import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import ReportIssue from "./pages/ReportIssue";
import TrackComplaint from "./pages/TrackComplaint";
import NearbyComplaints from "./pages/NearbyComplaints";
import MyComplaints from "./pages/MyComplaints";
import DashboardHome from "./pages/dashboard/DashboardHome";
import CityStats from "./pages/dashboard/CityStats";
import ComplaintDetail from "./pages/ComplaintDetail";

function App() {

  return (

    <BrowserRouter>

      <Layout>

        <Routes>

          <Route path="/" element={<ReportIssue />} />

          <Route path="/track" element={<TrackComplaint />} />

          <Route path="/nearby" element={<NearbyComplaints />} />

          <Route path="/my-complaints" element={<MyComplaints />} />

          <Route path="/dashboard" element={<DashboardHome />} />

          <Route path="/dashboard/city" element={<CityStats />} />

          <Route path="/complaint" element={<ComplaintDetail />} />

        </Routes>

      </Layout>

    </BrowserRouter>

  );
}
export default App;