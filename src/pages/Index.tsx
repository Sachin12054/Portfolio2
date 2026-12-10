import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import OtherProjectsSection from '@/components/OtherProjectsSection';
import ExperienceSection from '@/components/ExperienceSection';
import EducationSection from '@/components/EducationSection';
import BuildArchiveSection from '@/components/BuildArchiveSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import SmoothScrollProvider from '@/components/motion/SmoothScrollProvider';
import DesktopCursorGlow from '@/components/motion/DesktopCursorGlow';
import {
  BackToTopButton,
  ScrollProgressBar,
} from '@/components/motion/MotionPrimitives';

const Index = () => {
  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-[#050705] text-[#F8FAFC] overflow-x-hidden">
        <DesktopCursorGlow />
        <ScrollProgressBar />
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <OtherProjectsSection />
          <ExperienceSection />
          <EducationSection />
          <BuildArchiveSection />
          <ContactSection />
        </main>
        <Footer />
        <BackToTopButton />
      </div>
    </SmoothScrollProvider>
  );
};

export default Index;
