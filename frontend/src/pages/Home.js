import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Mission from "../components/Mission";
import Stats from "../components/stats";
import WhyChoose from "../components/WhyChoose";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">

      <Navbar />

      <Hero />

      <Mission />

      <Stats />

      <WhyChoose />

      

    </div>
  );
}

export default Home;