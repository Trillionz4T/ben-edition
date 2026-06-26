import React, { useState, useEffect } from "react";
import { useForm } from "@mantine/form";
import { validateString } from "../utils/common";
import { Group, Select, TextInput, Button } from "@mantine/core";
import useCountries from "../hooks/useCountries";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import MapFlyTo from "./MapFlyTo";

const AddLocation = ({ propertyDetails, setPropertyDetails, nextStep }) => {
  const { getAll } = useCountries();
  const countries = getAll();

  const form = useForm({
    initialValues: {
      country: propertyDetails?.country || "",
      city: propertyDetails?.city || "",
      address: propertyDetails?.address || "",
    },
    validate: {
      country: (value) => validateString(value),
      city: (value) => validateString(value),
      address: (value) => validateString(value),
    },
  });

  const { country, city, address } = form.values;

  // State for map position
  const [coords, setCoords] = useState([51.505, -0.09]);

  // Geocode whenever inputs change
  useEffect(() => {
    const fetchCoords = async () => {
      if (!country && !city && !address) return;

      const query = `${address} ${city} ${country}`;
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
        query
      )}`;

      try {
        const res = await fetch(url);
        const data = await res.json();

        if (data && data.length > 0) {
          setCoords([parseFloat(data[0].lat), parseFloat(data[0].lon)]);
        }
      } catch (err) {
        console.error("Geocoding failed:", err);
      }
    };

    fetchCoords();
  }, [country, city, address]);

  const handleSubmit = () => {
   const {hasError} = form.validate();
    if (!hasError) {
      setPropertyDetails((prev) => ({ ...prev, country, city, address }));
      nextStep();
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit();
      }}
    >
      <div className="flexCenter">
        {/* LEFT SIDE */}
        <div className="flexCenter flex-1">
          <div>
            <Select
              w={"100%"}
              withAsterisk
              label="Country"
              clearable
              searchable
              data={countries}
              {...form.getInputProps("country", { type: "input" })}
            />
            <TextInput
              w={"100%"}
              withAsterisk
              label="City"
              {...form.getInputProps("city", { type: "input" })}
            />
            <TextInput
              w={"100%"}
              withAsterisk
              label="Address"
              {...form.getInputProps("address", { type: "input" })}
            />
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex-1">
          <MapContainer
            center={coords}
            zoom={5}
            style={{ height: "300px", width: "100%" }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />
            <Marker position={coords}>
              <Popup>
                {city}, {country} <br /> {address}
              </Popup>
            </Marker>
            <MapFlyTo lat={coords[0]} lng={coords[1]} />
          </MapContainer>
        </div>
      </div>

      <Group justify="center" mt={"xl"}>
        <Button type="submit">Next</Button>
      </Group>
    </form>
  );
};

export default AddLocation;
