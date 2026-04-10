import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getComplaint } from "../services/api";
import ComplaintTimeline from "../components/ComplaintTimeline";

function ComplaintDetail() {

  const [searchParams] = useSearchParams();
  const ticketId = searchParams.get("id");

  const [complaint, setComplaint] = useState(null);

  useEffect(() => {

    fetchComplaint();

  }, []);

  const fetchComplaint = async () => {

    const res = await getComplaint(ticketId);

    setComplaint(res.data);

  };

  if (!complaint) {
  return (
    <div style={{padding:"30px"}}>
      <h2>Loading complaint details...</h2>
    </div>
  );
}

  return (

    <div>

      <h1>Complaint Details</h1>

      <p>
        <strong>Ticket ID:</strong> {complaint.id}
      </p>

      <p>
        <strong>Issue:</strong> {complaint.issue_type}
      </p>

      <p>
        <strong>Status:</strong> {complaint.status}
      </p>

      <p>
        <strong>Description:</strong> {complaint.description}
      </p>

      <ComplaintTimeline status={complaint.status} />

    </div>

  );

}

export default ComplaintDetail;