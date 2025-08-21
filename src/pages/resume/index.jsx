import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import ResumeHeader from './components/ResumeHeader';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import EducationSection from './components/EducationSection';
import CertificationsSection from './components/CertificationsSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';

const Resume = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for smooth page transition
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // Mock personal information
  const personalInfo = {
    name: "Ankit Jangid",
    title: "Senior Full Stack Developer & Technical Lead",
    email: "ankit.jangid@email.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    website: "https://ankitjangid.dev",
    linkedin: "https://linkedin.com/in/ankitjangid",
    github: "https://github.com/ankitjangid",
    profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    summary: `Innovative Full Stack Developer with 8+ years of experience building scalable web applications and leading cross-functional teams. Expertise in React, Node.js, and cloud technologies with a proven track record of delivering high-impact solutions that drive business growth. Passionate about clean code, performance optimization, and mentoring junior developers.`
  };

  // Mock experience data
  const experiences = [
    {
      position: "Senior Full Stack Developer & Technical Lead",
      company: "TechCorp Solutions",
      location: "San Francisco, CA",
      startDate: "2022-01-15",
      endDate: "Present",
      description: `Leading a team of 6 developers in building next-generation SaaS platforms using React, Node.js, and AWS. Responsible for architecture decisions, code reviews, and mentoring junior developers while maintaining hands-on development responsibilities.`,
      achievements: [
        "Increased application performance by 40% through code optimization and caching strategies",
        "Led migration from monolithic to microservices architecture, reducing deployment time by 60%",
        "Implemented CI/CD pipelines that decreased bug reports by 35% and improved release frequency",
        "Mentored 4 junior developers, with 3 receiving promotions within 18 months",
        "Architected real-time collaboration features serving 50,000+ concurrent users"
      ],
      technologies: ["React", "Node.js", "TypeScript", "AWS", "Docker", "PostgreSQL", "Redis", "GraphQL"]
    },
    {
      position: "Full Stack Developer",
      company: "InnovateTech Inc",
      location: "Austin, TX",
      startDate: "2019-06-01",
      endDate: "2021-12-31",
      description: `Developed and maintained multiple client-facing applications using modern JavaScript frameworks. Collaborated with UX/UI designers and product managers to deliver user-centric solutions.`,
      achievements: [
        "Built responsive web applications serving 100,000+ monthly active users",
        "Reduced page load times by 50% through performance optimization techniques",
        "Implemented automated testing suite achieving 90% code coverage",
        "Contributed to open-source projects with 500+ GitHub stars",
        "Delivered 15+ projects on time and within budget"
      ],
      technologies: ["React", "Vue.js", "Express.js", "MongoDB", "Firebase", "Jest", "Cypress"]
    },
    {
      position: "Frontend Developer",
      company: "Digital Dynamics",
      location: "Remote",
      startDate: "2017-03-15",
      endDate: "2019-05-30",
      description: `Specialized in creating interactive user interfaces and optimizing user experience across various web platforms. Worked closely with design teams to implement pixel-perfect designs.`,
      achievements: [
        "Developed 20+ responsive websites with 99.9% uptime",
        "Improved user engagement by 25% through UX/UI enhancements",
        "Created reusable component library used across 10+ projects",
        "Reduced development time by 30% through automation tools",
        "Achieved 95+ Google PageSpeed scores on all projects"
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "jQuery", "Bootstrap", "Sass", "Webpack"]
    }
  ];

  // Mock skills data
  const skillCategories = [
    {
      name: "Frontend Development",
      skills: [
        { name: "React", icon: "Code", proficiency: "Expert", experience: "6", projects: 25 },
        { name: "TypeScript", icon: "FileCode", proficiency: "Advanced", experience: "4", projects: 18 },
        { name: "Vue.js", icon: "Layers", proficiency: "Advanced", experience: "3", projects: 12 },
        { name: "Next.js", icon: "Zap", proficiency: "Advanced", experience: "3", projects: 15 },
        { name: "HTML5/CSS3", icon: "Layout", proficiency: "Expert", experience: "8", projects: 40 },
        { name: "Tailwind CSS", icon: "Palette", proficiency: "Expert", experience: "4", projects: 20 }
      ]
    },
    {
      name: "Backend Development",
      skills: [
        { name: "Node.js", icon: "Server", proficiency: "Expert", experience: "6", projects: 22 },
        { name: "Express.js", icon: "Globe", proficiency: "Expert", experience: "5", projects: 20 },
        { name: "Python", icon: "Code2", proficiency: "Advanced", experience: "4", projects: 10 },
        { name: "GraphQL", icon: "Share2", proficiency: "Advanced", experience: "3", projects: 8 },
        { name: "REST APIs", icon: "Link", proficiency: "Expert", experience: "6", projects: 30 },
        { name: "Microservices", icon: "Grid", proficiency: "Advanced", experience: "3", projects: 6 }
      ]
    },
    {
      name: "Database & Cloud",
      skills: [
        { name: "PostgreSQL", icon: "Database", proficiency: "Advanced", experience: "5", projects: 15 },
        { name: "MongoDB", icon: "HardDrive", proficiency: "Advanced", experience: "4", projects: 12 },
        { name: "AWS", icon: "Cloud", proficiency: "Advanced", experience: "4", projects: 18 },
        { name: "Docker", icon: "Package", proficiency: "Advanced", experience: "3", projects: 10 },
        { name: "Redis", icon: "Zap", proficiency: "Intermediate", experience: "2", projects: 8 },
        { name: "Firebase", icon: "Flame", proficiency: "Advanced", experience: "3", projects: 12 }
      ]
    },
    {
      name: "Tools & Others",
      skills: [
        { name: "Git", icon: "GitBranch", proficiency: "Expert", experience: "8", projects: 50 },
        { name: "Jest/Testing", icon: "CheckSquare", proficiency: "Advanced", experience: "4", projects: 20 },
        { name: "Webpack", icon: "Settings", proficiency: "Advanced", experience: "5", projects: 25 },
        { name: "CI/CD", icon: "Repeat", proficiency: "Advanced", experience: "3", projects: 15 },
        { name: "Agile/Scrum", icon: "Users", proficiency: "Expert", experience: "6", projects: 30 },
        { name: "Leadership", icon: "Crown", proficiency: "Advanced", experience: "3", projects: 8 }
      ]
    }
  ];

  // Mock education data
  const education = [
    {
      degree: "Master of Science in Computer Science",
      institution: "Stanford University",
      location: "Stanford, CA",
      startDate: "2015-09-01",
      endDate: "2017-06-15",
      grade: "3.8",
      gradeType: "GPA",
      description: `Specialized in Software Engineering and Human-Computer Interaction. Completed thesis on "Scalable Web Application Architecture Patterns" with focus on microservices and distributed systems.`,
      coursework: [
        "Advanced Algorithms",
        "Distributed Systems",
        "Human-Computer Interaction",
        "Software Engineering",
        "Database Systems",
        "Machine Learning"
      ],
      achievements: [
        "Dean\'s List for 3 consecutive semesters",
        "Graduate Teaching Assistant for Web Development course",
        "Published research paper on microservices architecture",
        "Winner of University Hackathon 2016"
      ]
    },
    {
      degree: "Bachelor of Technology in Computer Science",
      institution: "Indian Institute of Technology (IIT) Delhi",
      location: "New Delhi, India",
      startDate: "2011-07-01",
      endDate: "2015-05-30",
      grade: "8.7",
      gradeType: "CGPA",
      description: `Strong foundation in computer science fundamentals with focus on software development and algorithms. Active participant in coding competitions and technical societies.`,
      coursework: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "Computer Networks",
        "Operating Systems",
        "Software Engineering",
        "Web Technologies"
      ],
      achievements: [
        "Ranked in top 10% of graduating class",
        "Captain of Programming Club for 2 years",
        "Winner of Inter-IIT Programming Contest 2014",
        "Completed internship at Google India"
      ]
    }
  ];

  // Mock certifications data
  const certifications = [
    {
      name: "AWS Certified Solutions Architect - Professional",
      issuer: "Amazon Web Services",
      issueDate: "2023-03-15",
      expiryDate: "2026-03-15",
      credentialId: "AWS-PSA-2023-001234",
      description: "Advanced certification demonstrating expertise in designing distributed applications and systems on AWS platform.",
      skills: ["AWS", "Cloud Architecture", "Scalability", "Security"],
      verificationUrl: "https://aws.amazon.com/verification",
      certificateUrl: "https://aws.amazon.com/certificate/download"
    },
    {
      name: "Google Cloud Professional Developer",
      issuer: "Google Cloud",
      issueDate: "2022-11-20",
      expiryDate: "2024-11-20",
      credentialId: "GCP-PD-2022-005678",
      description: "Certification validating skills in developing scalable applications using Google Cloud Platform services.",
      skills: ["Google Cloud", "Kubernetes", "App Engine", "Cloud Functions"],
      verificationUrl: "https://cloud.google.com/verification",
      certificateUrl: "https://cloud.google.com/certificate/download"
    },
    {
      name: "Certified Kubernetes Administrator (CKA)",
      issuer: "Cloud Native Computing Foundation",
      issueDate: "2023-01-10",
      expiryDate: "2026-01-10",
      credentialId: "CKA-2023-009876",
      description: "Hands-on certification demonstrating skills in Kubernetes cluster administration and troubleshooting.",
      skills: ["Kubernetes", "Container Orchestration", "DevOps", "Docker"],
      verificationUrl: "https://cncf.io/verification",
      certificateUrl: "https://cncf.io/certificate/download"
    },
    {
      name: "MongoDB Certified Developer",
      issuer: "MongoDB Inc.",
      issueDate: "2022-08-05",
      expiryDate: "Never",
      credentialId: "MDB-DEV-2022-112233",
      description: "Certification demonstrating proficiency in MongoDB database design, development, and optimization.",
      skills: ["MongoDB", "NoSQL", "Database Design", "Aggregation"],
      verificationUrl: "https://university.mongodb.com/verification",
      certificateUrl: "https://university.mongodb.com/certificate/download"
    }
  ];

  // Mock projects data
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with real-time inventory management, payment processing, and analytics dashboard.",
      fullDescription: `Comprehensive e-commerce platform built for a mid-size retailer, handling 10,000+ daily transactions. Features include real-time inventory tracking, multi-payment gateway integration, advanced search and filtering, order management system, and comprehensive analytics dashboard. The platform supports multiple vendors, automated email notifications, and mobile-responsive design.`,
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      technologies: ["React", "Node.js", "PostgreSQL", "Stripe", "AWS", "Redis"],
      status: "Completed",
      type: "Web Application",
      duration: "6 months",
      teamSize: 4,
      role: "Technical Lead",
      features: [
        "Real-time inventory management with low-stock alerts",
        "Multi-vendor marketplace with commission tracking",
        "Advanced search with filters and sorting options",
        "Secure payment processing with multiple gateways",
        "Comprehensive admin dashboard with analytics",
        "Mobile-responsive design with PWA capabilities"
      ],
      challenges: [
        {
          problem: "High-traffic performance optimization",
          solution: "Implemented Redis caching and database query optimization, reducing response time by 60%"
        },
        {
          problem: "Real-time inventory synchronization",
          solution: "Built WebSocket-based system for instant inventory updates across all user sessions"
        }
      ],
      liveUrl: "https://ecommerce-demo.ankitjangid.dev",
      githubUrl: "https://github.com/ankitjangid/ecommerce-platform"
    },
    {
      title: "Task Management System",
      description: "Collaborative project management tool with real-time updates, team collaboration features, and advanced reporting.",
      fullDescription: `Enterprise-grade task management system designed for remote teams. Features include Kanban boards, Gantt charts, time tracking, team collaboration tools, file sharing, and comprehensive reporting. The system supports multiple projects, custom workflows, and integrates with popular tools like Slack and GitHub.`,
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
      technologies: ["Vue.js", "Express.js", "MongoDB", "Socket.io", "Docker"],
      status: "Completed",
      type: "SaaS Platform",
      duration: "8 months",
      teamSize: 5,
      role: "Full Stack Developer",
      features: [
        "Drag-and-drop Kanban boards with custom columns",
        "Interactive Gantt charts for project timeline visualization",
        "Real-time collaboration with live cursors and comments",
        "Time tracking with detailed reporting and analytics",
        "File sharing and version control integration",
        "Custom workflow automation and notifications"
      ],
      challenges: [
        {
          problem: "Real-time collaboration performance",
          solution: "Optimized WebSocket connections and implemented efficient data synchronization algorithms"
        },
        {
          problem: "Complex permission system",
          solution: "Designed flexible role-based access control with granular permissions"
        }
      ],
      liveUrl: "https://taskmanager-demo.ankitjangid.dev",
      githubUrl: "https://github.com/ankitjangid/task-management"
    },
    {
      title: "Analytics Dashboard",
      description: "Real-time data visualization platform with interactive charts, custom reports, and automated insights.",
      fullDescription: `Advanced analytics platform for business intelligence, featuring real-time data processing, interactive visualizations, and automated report generation. The dashboard processes millions of data points daily and provides actionable insights through machine learning algorithms.`,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      technologies: ["React", "D3.js", "Python", "FastAPI", "PostgreSQL", "AWS"],
      status: "In Progress",
      type: "Data Platform",
      duration: "4 months",
      teamSize: 3,
      role: "Frontend Lead",
      features: [
        "Interactive charts and graphs with drill-down capabilities",
        "Real-time data streaming and visualization",
        "Custom report builder with drag-and-drop interface",
        "Automated insights using machine learning algorithms",
        "Export functionality for various formats (PDF, Excel, CSV)",
        "Mobile-responsive design with touch-friendly interactions"
      ],
      challenges: [
        {
          problem: "Large dataset visualization performance",
          solution: "Implemented data virtualization and progressive loading techniques"
        },
        {
          problem: "Real-time data synchronization",
          solution: "Built efficient WebSocket-based data streaming with conflict resolution"
        }
      ],
      liveUrl: "https://analytics-demo.ankitjangid.dev",
      githubUrl: "https://github.com/ankitjangid/analytics-dashboard"
    }
  ];

  const handleDownloadPDF = () => {
    // Simulate PDF download
    const link = document.createElement('a');
    link.href = '/assets/resume/Ankit_Jangid_Resume.pdf';
    link.download = 'Ankit_Jangid_Resume.pdf';
    document.body?.appendChild(link);
    link?.click();
    document.body?.removeChild(link);
  };

  const handleDownloadWord = () => {
    // Simulate Word document download
    const link = document.createElement('a');
    link.href = '/assets/resume/Ankit_Jangid_Resume.docx';
    link.download = 'Ankit_Jangid_Resume.docx';
    document.body?.appendChild(link);
    link?.click();
    document.body?.removeChild(link);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground font-body">Loading resume...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Resume - Ankit Jangid | Senior Full Stack Developer</title>
        <meta name="description" content="Comprehensive resume of Ankit Jangid - Senior Full Stack Developer with 8+ years of experience in React, Node.js, and cloud technologies. Download PDF or view interactive version." />
        <meta name="keywords" content="Ankit Jangid, Full Stack Developer, Resume, React, Node.js, JavaScript, TypeScript, AWS, Portfolio" />
        <meta property="og:title" content="Resume - Ankit Jangid | Senior Full Stack Developer" />
        <meta property="og:description" content="Comprehensive resume showcasing 8+ years of full stack development experience with detailed project portfolio and technical skills." />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content="https://ankitjangid.dev/resume" />
        <link rel="canonical" href="https://ankitjangid.dev/resume" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-20 lg:pt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Resume Header */}
            <ResumeHeader 
              personalInfo={personalInfo}
              onDownloadPDF={handleDownloadPDF}
              onDownloadWord={handleDownloadWord}
            />

            {/* Professional Experience */}
            <ExperienceSection experiences={experiences} />

            {/* Technical Skills */}
            <SkillsSection skillCategories={skillCategories} />

            {/* Education */}
            <EducationSection education={education} />

            {/* Certifications */}
            <CertificationsSection certifications={certifications} />

            {/* Featured Projects */}
            <ProjectsSection projects={projects} />

            {/* Contact Section */}
            <ContactSection />
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-muted/30 border-t border-border py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-muted-foreground font-body text-sm">
                © {new Date()?.getFullYear()} Ankit Jangid. All rights reserved.
              </p>
              <p className="text-muted-foreground font-body text-xs mt-2">
                Last updated: January 2025
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Resume;