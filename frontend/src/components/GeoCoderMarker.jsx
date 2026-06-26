import React, { useEffect, useState, useCallback, useRef } from 'react';
import { Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import "leaflet/dist/leaflet.css";
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

// Set default marker icon
const DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
});
L.Marker.prototype.options.icon = DefaultIcon;

const GeoCoderMarker = ({ address, setGeoPosition }) => {
  const map = useMap();
  const [position, setPosition] = useState([60, 19]); // default position
  const [isGeocoding, setIsGeocoding] = useState(false);
  const [geocodedAddress, setGeocodedAddress] = useState('');
  const isMounted = useRef(true);

  // Prevent state updates after unmount
  useEffect(() => {
    return () => { isMounted.current = false; };
  }, []);

  const updatePosition = useCallback((newPosition, displayName = '') => {
    if (!isMounted.current) return;
    setPosition(newPosition);
    setGeocodedAddress(displayName || address);
    if (setGeoPosition) setGeoPosition(newPosition);
    map.flyTo(newPosition, 15);
  }, [map, setGeoPosition, address]);

  const geocodeAddress = useCallback(async (searchAddress) => {
    if (!searchAddress) return null;

    try {
      const encodedAddress = encodeURIComponent(searchAddress);
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodedAddress}&limit=5&addressdetails=1`
      );
      const data = await response.json();

      if (data && data.length > 0) {
        // Pick the best result based on importance
        let bestResult = data[0];
        let bestScore = parseFloat(bestResult.importance || 0);

        for (const result of data) {
          let score = parseFloat(result.importance || 0);
          if (result.class === 'building') score += 0.4;
          if (result.class === 'place' && result.type === 'house') score += 0.3;
          if (result.type === 'residential') score += 0.2;
          if (score > bestScore) {
            bestScore = score;
            bestResult = result;
          }
        }

        return {
          position: [parseFloat(bestResult.lat), parseFloat(bestResult.lon)],
          displayName: bestResult.display_name,
        };
      }
    } catch (error) {
      console.error('Geocoding error:', error);
    }

    return null;
  }, []);

  useEffect(() => {
    if (!address) return;

    let cancelled = false;

    const performGeocoding = async () => {
      if (!isMounted.current) return;

      setIsGeocoding(true);

      try {
        const result = await geocodeAddress(address);

        if (!cancelled) {
          if (result) {
            updatePosition(result.position, result.displayName);
          } else {
            console.warn('Geocoding failed, using fallback');
            updatePosition([0, 0], 'Location not found');
          }
        }
      } catch (err) {
        console.error('Geocoding failed:', err);
        if (!cancelled) updatePosition([0, 0], 'Location not found');
      } finally {
        if (!cancelled) setIsGeocoding(false);
      }
    };

    performGeocoding();

    return () => { cancelled = true; }; // cancel updates if component unmounts
  }, [address, geocodeAddress, updatePosition]);

  return (
    <Marker position={position}>
      <Popup>
        <div>
          <strong>Address:</strong><br />
          {geocodedAddress || address}
          {isGeocoding && <div><em>Finding location...</em></div>}
        </div>
      </Popup>
    </Marker>
  );
};

export default GeoCoderMarker;
