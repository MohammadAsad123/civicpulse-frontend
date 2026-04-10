import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { useEffect, useState } from "react";

function LocationMarker({ tempLocation, setTempLocation }) {

  useMapEvents({
    click(e) {
      setTempLocation({
        lat: e.latlng.lat,
        lng: e.latlng.lng
      });
    }
  });

  return tempLocation ? <Marker position={[tempLocation.lat, tempLocation.lng]} /> : null;
}

function MapPicker({ setLocation }) {

  const [tempLocation, setTempLocation] = useState(null);
  const [confirmedLocation, setConfirmedLocation] = useState(null);
  const [center, setCenter] = useState([20.5937, 78.9629]);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {

    if (navigator.geolocation) {

      navigator.geolocation.getCurrentPosition(
        (pos) => {

          const userLocation = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude
          };

          setCenter([userLocation.lat, userLocation.lng]);
          setTempLocation(userLocation);
          setMapLoaded(true);

        },
        () => {
          console.log("Location permission denied, using default location");
          setMapLoaded(true);
        }
      );

    } else {
      setMapLoaded(true);
    }

  }, []);

  const confirmLocation = () => {

    if (!tempLocation) return;

    setConfirmedLocation(tempLocation);
    setLocation(tempLocation);

  };

  return (
    <div>

      {mapLoaded && (
        <>
          <MapContainer
            center={center}
            zoom={15}
            style={{ height: "350px", width: "100%", borderRadius: "8px" }}
          >

            <TileLayer
              attribution="&copy; OpenStreetMap"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <LocationMarker tempLocation={tempLocation} setTempLocation={setTempLocation} />

          </MapContainer>

          <button onClick={confirmLocation} style={{ marginTop: "10px", padding: "8px 16px", cursor: "pointer" }}>
            Confirm Location
          </button>

          {confirmedLocation && (
            <p style={{ marginTop: "10px", fontSize: "14px" }}>
              ✓ Selected Location:
              <br/>
              Lat: {confirmedLocation.lat.toFixed(6)}
              <br/>
              Lng: {confirmedLocation.lng.toFixed(6)}
            </p>
          )}
        </>
      )}

    </div>
  );
}

export default MapPicker;