import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { useEffect, useState } from "react";

function LocationMarker({ setTempLocation }) {

  const [position, setPosition] = useState(null);

  useMapEvents({
    click(e) {
      setPosition(e.latlng);
      setTempLocation(e.latlng);
    }
  });

  return position ? <Marker position={position} /> : null;
}

function MapPicker({ setLocation }) {

  const [tempLocation, setTempLocation] = useState(null);
  const [confirmedLocation, setConfirmedLocation] = useState(null);
  const [center, setCenter] = useState([20.5937, 78.9629]);

  useEffect(() => {

    if (navigator.geolocation) {

      navigator.geolocation.getCurrentPosition(
        (pos) => {

          const coords = [
            pos.coords.latitude,
            pos.coords.longitude
          ];

          setCenter(coords);
          setTempLocation({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude
          });

        },
        () => {
          console.log("Location permission denied");
        }
      );

    }

  }, []);

  const confirmLocation = () => {

    if (!tempLocation) return;

    setConfirmedLocation(tempLocation);
    setLocation(tempLocation);

  };

  return (
    <div>

      <MapContainer
        center={center}
        zoom={15}
        style={{ height: "350px", width: "100%" }}
      >

        <TileLayer
          attribution="&copy; OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <LocationMarker setTempLocation={setTempLocation} />

      </MapContainer>

      <button onClick={confirmLocation} style={{marginTop:"10px"}}>
        Confirm Location
      </button>

      {confirmedLocation && (
        <p>
          Selected Location:
          <br/>
          Lat: {confirmedLocation.lat}
          <br/>
          Lng: {confirmedLocation.lng}
        </p>
      )}

    </div>
  );
}

export default MapPicker;