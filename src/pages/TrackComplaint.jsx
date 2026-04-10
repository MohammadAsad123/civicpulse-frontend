import { useState } from "react";
import { getComplaint } from "../services/api";
import ComplaintTimeline from "../components/ComplaintTimeline";

function TrackComplaint() {

  const [ticketId, setTicketId] = useState("");
  const [complaint, setComplaint] = useState(null);

  const handleSearch = async () => {

    try {

      const res = await getComplaint(ticketId);

      setComplaint(res.data);

    } catch (err) {

      alert("Complaint not found");

    }

  };

  return (

    <div>

      <h1>Track Complaint</h1>

      <input
        placeholder="Enter Ticket ID"
        value={ticketId}
        onChange={(e) => setTicketId(e.target.value)}
      />

      <button onClick={handleSearch}>
        Track
      </button>

      {complaint && (

        <div style={{marginTop:"20px"}}>

          <h3>Ticket ID: {complaint.id}</h3>

          <p>Issue Type: {complaint.issue_type}</p>

          <p>Status: {complaint.status}</p>

          <p>SLA Deadline: {complaint.sla_deadline}</p>

          <ComplaintTimeline status={complaint.status} />

        </div>

      )}

    </div>

  );

}

export default TrackComplaint;