import React from "react";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Achievements from "../components/Achievements";
import Properties from "../components/Properties";
import About from "../components/About";
import Testimonials from "../components/Testimonials";
import GeocodeDebugger from "../components/GeocodeDebugger";



const Home = () => {
  return (
    <main className="!mx-auto max-w-[1440px] bg-gradient-to-r from-primary via-white to-white">
        <Hero />
        <Features />
        <Achievements />
        <Properties />
        <About />  
        <Testimonials />
         <GeocodeDebugger className="!mt-10"/>
    </main>
  )
};

export default Home;