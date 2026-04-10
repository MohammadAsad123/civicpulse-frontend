import { Link } from "react-router-dom";

function Navbar() {

  return (
    <nav style={{
      display:"flex",
      justifyContent:"space-between",
      padding:"15px",
      background:"#222",
      color:"white"
    }}>

      <h2>CivicPulse</h2>

      <div style={{display:"flex", gap:"20px"}}>

        <Link to="/" style={{color:"white"}}>Report</Link>

        <Link to="/track" style={{color:"white"}}>Track</Link>

        <Link to="/nearby" style={{color:"white"}}>Nearby</Link>

        <Link to="/dashboard" style={{color:"white"}}>Dashboard</Link>

      </div>

    </nav>
  );

}

export default Navbar;