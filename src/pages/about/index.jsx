import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import PhilosophySection from './components/PhilosophySection';
import TimelineSection from './components/TimelineSection';
import SkillsSection from './components/SkillsSection';
import BehindScenesSection from './components/BehindScenesSection';
import TestimonialsSection from './components/TestimonialsSection';

const About = () => {
  return (
    <>
      <Helmet>
        <title>About - Ankit Jangid | Full Stack Developer & Technical Leader</title>
        <meta name="description" content="Get to know Ankit Jangid - a passionate Full Stack Developer with 5+ years of experience building scalable web applications. Discover my journey, skills, and philosophy." />
        <meta name="keywords" content="Ankit Jangid, Full Stack Developer, React Developer, Node.js, AWS, About Me, Developer Story" />
        <meta property="og:title" content="About Ankit Jangid - Full Stack Developer" />
        <meta property="og:description" content="Passionate developer who believes in the intersection of technical excellence and creative vision. Learn about my journey and expertise." />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content="https://ankitjangid.dev/about" />
        <link rel="canonical" href="https://ankitjangid.dev/about" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16 lg:pt-20">
          <HeroSection />
          <PhilosophySection />
          <TimelineSection />
          <SkillsSection />
          <BehindScenesSection />
          <TestimonialsSection />
        </main>
      </div>
    </>
  );
};

export default About;