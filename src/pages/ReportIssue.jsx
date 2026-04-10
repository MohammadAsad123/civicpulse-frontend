import { useState } from "react";
import api from "../services/api";
import ImageUpload from "../components/ImageUpload";
import MapPicker from "../components/MapPicker";

const labelMap = {
  "Garbage Dataset": "Garbage Issue",
  "Road Dataset": "Road Problem",
  "Street Light Dataset": "Street Light Issue",
  "Water Issues Dataset": "Water Leakage",
  "No Issue Dataset": "No Issue Detected"
};

function ReportIssue() {

  const [prediction, setPrediction] = useState(null);
  const [image, setImage] = useState(null);
  const [location, setLocation] = useState(null);
  const [description, setDescription] = useState("");
  const [ticketId, setTicketId] = useState(null);

  const handleSubmit = async () => {

    if (!image || !location) {
      alert("Upload image and confirm location");
      return;
    }

    const formData = new FormData();

    formData.append("file", image);
    formData.append("latitude", location.lat);
    formData.append("longitude", location.lng);
    formData.append("description", description);

    const res = await api.post("/complaints", formData);

    setTicketId(res.data.ticket_id);

  };

  return (
    <div style={{maxWidth:"800px", margin:"auto"}}>

      <h1>Report Civic Issue</h1>

      {!ticketId && (

        <>
        <div style={{border:"1px solid #ddd", padding:"15px", marginBottom:"20px"}}>
          <h3>Upload Photo</h3>

          <ImageUpload setPrediction={setPrediction} setImage={setImage} />

          {prediction && (
            <p>
              <b>{labelMap[prediction.predicted_class]}</b> detected
              ({Math.round(prediction.confidence * 100)}% confidence)
            </p>
          )}

        </div>

        <div style={{border:"1px solid #ddd", padding:"15px", marginBottom:"20px"}}>
          <h3>Select Location</h3>

          <MapPicker setLocation={setLocation} />

        </div>

        <div style={{border:"1px solid #ddd", padding:"15px", marginBottom:"20px"}}>

          <h3>Description</h3>

          <textarea
            rows="4"
            style={{width:"100%"}}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

        </div>

        <button onClick={handleSubmit}>
          Submit Complaint
        </button>

        </>

      )}

      {ticketId && (

        <div style={{border:"1px solid green", padding:"20px"}}>

          <h2>Complaint Submitted Successfully</h2>

          <h3>Ticket ID: {ticketId}</h3>

          <h4>Summary</h4>

          <p>
            Issue Type: {labelMap[prediction.predicted_class]}
          </p>

          <p>
            Location:
            <br/>
            Lat: {location.lat}
            <br/>
            Lng: {location.lng}
          </p>

          <p>
            Description: {description}
          </p>

        </div>

      )}

    </div>
  );
}

export default ReportIssue;