import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Navbar from "../components/website/Navbar";
import HeroSection from "../components/website/HeroSection";
import CustomersSection from "../components/website/CustomersSection";
import PromiseSection from "../components/website/PromiseSection";
import AwardsSection from "../components/website/AwardsSection";
import FeaturesTabsSection from "../components/website/FeaturesTabsSection";
import TestimonialSection from "../components/website/TestimonialSection";
import BusinessSolutionSection from "../components/website/BusinessSolutionSection";
import BlogSection from "../components/website/BlogSection";
import Footer from "../components/website/Footer";

const UserWebsite = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      <Navbar onLogout={handleLogout} />
      <HeroSection />
      <CustomersSection />
      <PromiseSection />
      <AwardsSection />
      <FeaturesTabsSection />
      <TestimonialSection />
      <BusinessSolutionSection />
      <BlogSection />
      <Footer />
    </div>
  );
};

export default UserWebsite;