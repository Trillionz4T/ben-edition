import React, { useState, useEffect, useCallback, useMemo } from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import GeoCoderMarker from "./GeoCoderMarker";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Optional: fallback marker icon
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Set default icon globally
const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});
L.Marker.prototype.options.icon = DefaultIcon;

const Map = ({ address, city, country }) => {
  // ✅ Memoize the full address to prevent unnecessary re-renders and format it better
  const fullAddress = useMemo(() => {
    // Clean and format the address for better geocoding
    const addressParts = [address, city, country].filter(part => part && part.trim());
    return addressParts.join(', ').replace(/,\s*,/g, ',').trim();
  }, [address, city, country]);
  
  const [geoPosition, setGeoPosition] = useState([0, 0]);

  // ✅ Use useCallback to prevent function recreation on every render
  const handleSetGeoPosition = useCallback((position) => {
    setGeoPosition(position);
  }, []);

  // ✅ Reset position when address changes
  useEffect(() => {
    setGeoPosition([0, 0]);
  }, [fullAddress]);

  // ✅ Memoize zoom calculation
  const zoomLevel = useMemo(() => {
    return (geoPosition[0] === 0 && geoPosition[1] === 0) ? 2 : 13;
  }, [geoPosition]);

  return (
    <MapContainer
      center={geoPosition}
      zoom={zoomLevel}
      scrollWheelZoom={false}
      className="w-full h-full rounded-xl z-0 !mt-4"
      key={fullAddress} // ✅ Force re-render only when address actually changes
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <GeoCoderMarker 
        address={fullAddress} 
        setGeoPosition={handleSetGeoPosition} 
      />
    </MapContainer>
  );
};

export default Map;