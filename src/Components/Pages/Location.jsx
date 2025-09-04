import React from "react";
import { useGeolocated } from "react-geolocated";

const Demo = () => {
  const { coords, isGeolocationAvailable, isGeolocationEnabled } =
    useGeolocated({
      positionOptions: {
        enableHighAccuracy: false,
      },
      userDecisionTimeout: 5000,
    });

  return !isGeolocationAvailable ? (
    <div>Your browser does not support Geolocation</div>
  ) : !isGeolocationEnabled ? (
    <div>Geolocation is not enabled</div>
  ) : coords ? (
    <div>
      {/* خريطة جوجل بناءً على الإحداثيات */}
      <iframe
        width="100%"
        height="100%"
        style={{ border: 0, marginTop: "20px" }}
        loading="lazy"
        allowFullScreen
        src={`https://www.google.com/maps?q=${coords.latitude},${coords.longitude}&z=15&output=embed`}
      ></iframe>
    </div>
  ) : (
    <div>Getting the location data…</div>
  );
};

export default Demo;
