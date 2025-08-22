import React from "react";
import HeroSection from "./components/home/HeroSection";
import FounderSection from "./components/home/FounderSection";
import HomeCard from "./components/home/HomeCard";
import AboutSection from "./components/home/AboutSection";
import ListServices from "./components/home/ListServices";
import CardCategories from "./components/home/CardCategories";
import EventCard from "./components/home/EventCard";
import ShowcaseSection from "./components/home/ShowcaseSection";
import ConatctForm from "./components/home/ContactForm";

const HomePage = () => {
  return (
    <>

      <HeroSection />
      <HomeCard />
      <FounderSection />

      <ListServices />
      <ShowcaseSection />

      <EventCard />
      <ConatctForm />

    </>
  )
}
export default HomePage