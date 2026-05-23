/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import AnnouncementBar from "./components/AnnouncementBar";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Programs from "./components/Programs";
import WhyChooseUs from "./components/WhyChooseUs";
import Transformations from "./components/Transformations";
import MembershipPlans from "./components/MembershipPlans";
import Trainers from "./components/Trainers";
import Schedule from "./components/Schedule";
import BmiCalorieCalculator from "./components/BmiCalorieCalculator";
import BlogTips from "./components/BlogTips";
import Gallery from "./components/Gallery";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingCTA from "./components/FloatingCTA";
import TrialModal from "./components/TrialModal";

export default function App() {
  const [isTrialModalOpen, setIsTrialModalOpen] = useState(false);

  const handleOpenTrialModal = () => {
    setIsTrialModalOpen(true);
  };

  const handleCloseTrialModal = () => {
    setIsTrialModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-luxury-black text-white selection:bg-neon-red selection:text-white glow-mesh overflow-x-hidden">
      
      {/* 1. Top Announcement Bar */}
      <AnnouncementBar />

      {/* Sticky Responsive Header */}
      <Navbar onOpenTrialModal={handleOpenTrialModal} />

      {/* 2. Hero Section */}
      <Hero onOpenTrialModal={handleOpenTrialModal} />

      {/* 3. About Revolution Fitness */}
      <About onOpenTrialModal={handleOpenTrialModal} />

      {/* 4. Fitness Programs Grid */}
      <Programs />

      {/* 5. Why Choose Revolution Fitness */}
      <WhyChooseUs />

      {/* 6. Transformations Before/After Split Drag Simulator */}
      <Transformations />

      {/* 7. Membership Subscriptions & Comparison Matrix */}
      <MembershipPlans onOpenTrialModal={handleOpenTrialModal} />

      {/* 8. Trainer Specialist Profiles */}
      <Trainers />

      {/* 9. Training Schedules & Class Timetable */}
      <Schedule />

      {/* EXTRA 1: Interactive Mass BMI & TDEE Calorie Calculators */}
      <BmiCalorieCalculator />

      {/* EXTRA 2: Scientific Fitness Mini-Blog and Tips Reader */}
      <BlogTips />

      {/* 11. Gym Floor Equipment Categorized Photos */}
      <Gallery />

      {/* 12. Frequently Answered Questions Accordions */}
      <FAQ />

      {/* 13. Vadodara Location Map, WhatsApp anchors, VIP Inquiry Lead Forms */}
      <Contact />

      {/* 14. Brand Site Index Footer */}
      <Footer />

      {/* Floating Action Triggers (Bouncing WhatsApp & Mobile Dock) */}
      <FloatingCTA onOpenTrialModal={handleOpenTrialModal} />

      {/* Modal Ticket Dialog Panel */}
      <TrialModal isOpen={isTrialModalOpen} onClose={handleCloseTrialModal} />

    </div>
  );
}
