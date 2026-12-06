import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToHash from "./components/ScrollToHash.jsx";
//import ProtectedRoute from "./components/ProtectedRoute.jsx";
//import Home from "./pages/Home.jsx";
//import BecomeDonor from "./pages/BecomeDonor.jsx";
//import EmergencyRequest from "./pages/EmergencyRequest.jsx";
import Contact from "./pages/Contact.jsx";
import Faq from "./pages/Faq.jsx";
import Privacy from "./pages/Privacy.jsx";
import Terms from "./pages/Terms.jsx";
//import AdminLogin from "./pages/AdminLogin.jsx";
//import AdminDashboard from "./pages/AdminDashboard.jsx";

export default function App() {
  return (
    <>
      <ScrollToHash />
      <Navbar />
      <main>
        <Routes>
          {/* <Route path="/" element={<Home />} /> */}
          {/* <Route path="/become-donor" element={<BecomeDonor />} /> */}
          {/* <Route path="/emergency" element={<EmergencyRequest />} /> */}
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          {/* <Route path="/admin/login" element={<AdminLogin />} /> */}
          {/* <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} /> */}
        </Routes>
      </main>
      <Footer />
    </>
  );
}
