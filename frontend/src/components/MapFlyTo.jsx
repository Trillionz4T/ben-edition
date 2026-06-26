// src/components/MapFlyTo.jsx
import { useEffect } from "react";
import { useMap } from "react-leaflet";

const MapFlyTo = ({ lat, lng }) => {
  const map = useMap();

  useEffect(() => {
    if (lat && lng) {
      map.flyTo([lat, lng], 12, { duration: 2 });
    }
  }, [lat, lng, map]);

  return null;
};

export default MapFlyTo;
