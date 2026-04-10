import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import API from "../services/api";

function MapUpdater({ center }) {
  const map = useMap();

  useEffect(() => {
    if (!center) return;
    map.setView(center, 13);
  }, [center, map]);

  return null;
}

function NearbyComplaints() {

  const [complaints, setComplaints] = useState([]);
  const [center, setCenter] = useState([19.0760, 72.8777]);
  const [userLocation, setUserLocation] = useState(null);

  useEffect(() => {
    fetchComplaints();

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const coords = [pos.coords.latitude, pos.coords.longitude];
          setCenter(coords);
          setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        },
        () => {
          console.log("Location permission denied, using default center");
        }
      );
    }
  }, []);

  const fetchComplaints = async () => {
    const res = await API.get("/dashboard/heatmap");
    setComplaints(res.data);
  };

  return (

    <div>

      <h1>Nearby Complaints</h1>

      <MapContainer
        center={center}
        zoom={13}
        style={{ height: "600px", width: "100%" }}
      >

        <TileLayer
          attribution="&copy; OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapUpdater center={center} />

        {userLocation && (
          <Marker position={[userLocation.lat, userLocation.lng]}>
            <Popup>You are here</Popup>
          </Marker>
        )}

        {complaints.map((c) => (

          <Marker key={c.id} position={[c.latitude, c.longitude]}>

            <Popup>

              <h3>{c.issue_type}</h3>

              <p>Severity: {c.severity_score}</p>

              <button>Upvote</button>

            </Popup>

          </Marker>

        ))}

      </MapContainer>

    </div>

  );

}

export default NearbyComplaints;