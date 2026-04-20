const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React from 'react';
import CustomCursor from '../components/nvx/CustomCursor';
import Navbar from '../components/nvx/Navbar';
import HeroSection from '../components/nvx/HeroSection';
import Portfolio3DCarousel from '../components/nvx/Portfolio3DCarousel';
import ProcessTimeline from '../components/nvx/ProcessTimeline';
import PricingSection from '../components/nvx/PricingSection';
import SuiviSection from '../components/nvx/SuiviSection';
import MultiStepForm from '../components/nvx/MultiStepForm';
import Footer from '../components/nvx/Footer';

const HERO_IMG = 'https://media.db.com/images/public/69e151ebf25216aca79cf2f2/4eeaaebec_generated_7b26e4d5.png';
const OFFICE_IMG = 'https://media.db.com/images/public/69e151ebf25216aca79cf2f2/dbe58c723_generated_bfdf05b1.png';

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-inter">
      <CustomCursor />
      <Navbar />
      <HeroSection heroImg={HERO_IMG} />
      <Portfolio3DCarousel />
      <ProcessTimeline />
      <PricingSection />
      <SuiviSection officeImg={OFFICE_IMG} />
      <MultiStepForm />
      <Footer />
    </div>
  );
}