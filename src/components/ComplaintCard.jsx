import { useNavigate } from "react-router-dom";

function ComplaintCard({ complaint }) {

  const navigate = useNavigate();

  // Calculate time since submission
  const created = new Date(complaint.created_at);
  const now = new Date();

  const minutes = Math.floor((now - created) / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  let timeAgo = "";

  if (minutes < 60) {
    timeAgo = `${minutes} minutes ago`;
  } 
  else if (hours < 24) {
    timeAgo = `${hours} hours ago`;
  } 
  else {
    timeAgo = `${days} days ago`;
  }

  return (

    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "20px",
        marginBottom: "15px",
        background: "#fff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        cursor: "pointer",
        transition: "0.2s"
      }}

      onClick={() => navigate(`/complaint?id=${complaint.id}`)}
    >

      <h3 style={{marginBottom:"10px"}}>
        {complaint.issue_type.replace("_", " ").toUpperCase()}
      </h3>

      <p>
        <strong>Ticket ID:</strong> {complaint.id}
      </p>

      <p>
        <strong>Status:</strong> {complaint.status}
      </p>

      <p>
        <strong>Reported:</strong> {timeAgo}
      </p>

      <p>
        <strong>SLA Deadline:</strong>{" "}
        {complaint.sla_deadline
          ? new Date(complaint.sla_deadline).toLocaleString()
          : "Not Available"}
      </p>

      <p>
        <strong>Priority Score:</strong> {complaint.priority_score}
      </p>

    </div>

  );

}

export default ComplaintCard;