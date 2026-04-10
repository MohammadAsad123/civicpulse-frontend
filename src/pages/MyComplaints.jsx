import { useEffect, useState } from "react";
import { getComplaints } from "../services/api";
import ComplaintCard from "../components/ComplaintCard";

function MyComplaints() {

  const [complaints, setComplaints] = useState([]);

  useEffect(() => {

    fetchComplaints();

  }, []);

  const fetchComplaints = async () => {

    const res = await getComplaints();

    setComplaints(res.data);

  };

  return (

    <div>

      <h1>My Complaints</h1>

      {complaints.map((c) => (

        <ComplaintCard key={c.id} complaint={c} />

      ))}

    </div>

  );

}

export default MyComplaints;