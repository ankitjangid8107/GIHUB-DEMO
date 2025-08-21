import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import ProjectCard from './components/ProjectCard';
import ProjectFilter from './components/ProjectFilter';
import ProjectModal from './components/ProjectModal';
import ProjectStats from './components/ProjectStats';
import FeaturedProject from './components/FeaturedProject';
import Button from '../../components/ui/Button';


const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState({
    technology: [],
    category: [],
    status: []
  });

  // Mock project data
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A comprehensive e-commerce solution with advanced inventory management, payment processing, and analytics dashboard.",
      fullDescription: `This project involved building a full-stack e-commerce platform from scratch, designed to handle high-traffic scenarios with seamless user experience. The platform includes advanced features like real-time inventory tracking, multiple payment gateway integrations, and comprehensive analytics for business insights.\n\nThe architecture was designed with scalability in mind, utilizing microservices pattern and cloud-native technologies to ensure optimal performance under varying loads.`,
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "AWS", "Docker"],
      category: "Web Application",
      status: "Live",
      timeline: "6 months",
      teamSize: "5 developers",
      role: "Full Stack Developer",
      year: "2024",
      featured: true,
      liveUrl: "https://example-ecommerce.com",
      githubUrl: "https://github.com/ankitjangid/ecommerce",
      challenge: "The main challenge was creating a scalable architecture that could handle thousands of concurrent users while maintaining fast response times and ensuring data consistency across multiple services.",
      solution: "Implemented a microservices architecture with Redis caching, database sharding, and CDN integration. Used event-driven architecture for real-time updates and implemented comprehensive monitoring and alerting systems.",
      features: [
        "Real-time inventory management",
        "Multi-vendor marketplace support",
        "Advanced search and filtering",
        "Mobile-responsive design",
        "Payment gateway integration",
        "Order tracking system",
        "Analytics dashboard",
        "SEO optimization"
      ],
      results: [
        { value: "99.9%", label: "Uptime" },
        { value: "2.3s", label: "Load Time" },
        { value: "45%", label: "Conversion Rate" }
      ]
    },
    {
      id: 2,
      title: "Task Management System",
      description: "A collaborative project management tool with real-time updates, team collaboration features, and advanced reporting.",
      fullDescription: `Developed a comprehensive task management system that enables teams to collaborate effectively on projects. The system features real-time synchronization, advanced project tracking, and detailed analytics to help teams optimize their workflow.\n\nThe application was built with a focus on user experience and performance, incorporating modern design principles and responsive layouts that work seamlessly across all devices.`,
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?w=800&h=600&fit=crop",
      technologies: ["Vue.js", "Express.js", "PostgreSQL", "Socket.io", "Redis"],
      category: "Productivity",
      status: "Live",
      timeline: "4 months",
      teamSize: "3 developers",
      role: "Frontend Lead",
      year: "2024",
      featured: false,
      liveUrl: "https://taskmanager-demo.com",
      githubUrl: "https://github.com/ankitjangid/taskmanager",
      challenge: "Creating a real-time collaborative environment where multiple users could work simultaneously without conflicts, while maintaining data integrity and providing instant feedback.",
      solution: "Implemented WebSocket connections for real-time updates, operational transformation for conflict resolution, and optimistic UI updates with rollback mechanisms for failed operations.",
      features: [
        "Real-time collaboration",
        "Drag-and-drop interface",
        "Time tracking",
        "File attachments",
        "Team chat integration",
        "Custom workflows",
        "Reporting dashboard",
        "Mobile app support"
      ],
      results: [
        { value: "40%", label: "Productivity Increase" },
        { value: "500+", label: "Active Users" },
        { value: "4.8/5", label: "User Rating" }
      ]
    },
    {
      id: 3,
      title: "Healthcare Dashboard",
      description: "A comprehensive healthcare management system with patient records, appointment scheduling, and medical analytics.",
      fullDescription: `Built a secure healthcare management platform that streamlines patient care workflows for medical professionals. The system includes comprehensive patient record management, appointment scheduling, and advanced analytics for healthcare insights.\n\nSecurity and compliance were paramount, implementing HIPAA-compliant data handling, encryption at rest and in transit, and comprehensive audit logging for all system interactions.`,
      image: "https://images.pixabay.com/photo/2017/10/04/09/56/laboratory-2815641_1280.jpg?w=800&h=600&fit=crop",
      technologies: ["Angular", "Spring Boot", "MySQL", "JWT", "Chart.js"],
      category: "Healthcare",
      status: "In Progress",
      timeline: "8 months",
      teamSize: "7 developers",
      role: "Backend Developer",
      year: "2024",
      featured: false,
      githubUrl: "https://github.com/ankitjangid/healthcare",
      challenge: "Ensuring HIPAA compliance while creating an intuitive user interface that could handle complex medical workflows and large datasets efficiently.",
      solution: "Implemented role-based access control, end-to-end encryption, comprehensive audit trails, and optimized database queries with proper indexing for handling large medical datasets.",
      features: [
        "Patient record management",
        "Appointment scheduling",
        "Medical history tracking",
        "Prescription management",
        "Insurance integration",
        "Reporting and analytics",
        "Mobile accessibility",
        "HIPAA compliance"
      ],
      results: [
        { value: "30%", label: "Time Saved" },
        { value: "1000+", label: "Patients Managed" },
        { value: "100%", label: "Compliance Rate" }
      ]
    },
    {
      id: 4,
      title: "Social Media Analytics",
      description: "An advanced analytics platform for social media management with sentiment analysis and engagement tracking.",
      fullDescription: `Created a comprehensive social media analytics platform that helps businesses understand their online presence and engagement patterns. The platform aggregates data from multiple social media channels and provides actionable insights through advanced analytics and machine learning algorithms.\n\nThe system processes millions of social media posts daily, providing real-time sentiment analysis, trend detection, and competitive analysis to help businesses make data-driven decisions.`,
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop",
      technologies: ["React", "Python", "TensorFlow", "MongoDB", "D3.js"],
      category: "Analytics",
      status: "Live",
      timeline: "5 months",
      teamSize: "4 developers",
      role: "Data Engineer",
      year: "2023",
      featured: false,
      liveUrl: "https://social-analytics-demo.com",
      challenge: "Processing and analyzing massive amounts of social media data in real-time while providing accurate sentiment analysis and meaningful insights.",
      solution: "Built a scalable data pipeline using Apache Kafka for real-time data streaming, implemented machine learning models for sentiment analysis, and created efficient data aggregation algorithms.",
      features: [
        "Multi-platform integration",
        "Real-time sentiment analysis",
        "Competitor analysis",
        "Trend detection",
        "Custom reporting",
        "Data visualization",
        "API integration",
        "Automated alerts"
      ],
      results: [
        { value: "95%", label: "Accuracy Rate" },
        { value: "10M+", label: "Posts Analyzed" },
        { value: "50+", label: "Brands Served" }
      ]
    },
    {
      id: 5,
      title: "Learning Management System",
      description: "An interactive online learning platform with course management, progress tracking, and assessment tools.",
      fullDescription: `Developed a comprehensive learning management system that facilitates online education with interactive course content, progress tracking, and comprehensive assessment tools. The platform supports multiple content types including videos, documents, quizzes, and interactive assignments.\n\nThe system was designed to scale for educational institutions of all sizes, from small training organizations to large universities, with features that support both synchronous and asynchronous learning models.`,
      image: "https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?w=800&h=600&fit=crop",
      technologies: ["Next.js", "Django", "PostgreSQL", "WebRTC", "AWS S3"],
      category: "Education",
      status: "Live",
      timeline: "7 months",
      teamSize: "6 developers",
      role: "Full Stack Developer",
      year: "2023",
      featured: false,
      liveUrl: "https://lms-platform-demo.com",
      githubUrl: "https://github.com/ankitjangid/lms",
      challenge: "Creating an engaging learning experience that could handle various content types, support live interactions, and provide comprehensive progress tracking for both students and instructors.",
      solution: "Implemented a modular content delivery system, integrated WebRTC for live sessions, created adaptive learning algorithms, and built comprehensive analytics dashboards for tracking learning outcomes.",
      features: [
        "Interactive course content",
        "Live video sessions",
        "Progress tracking",
        "Assessment tools",
        "Discussion forums",
        "Mobile learning app",
        "Certification system",
        "Analytics dashboard"
      ],
      results: [
        { value: "85%", label: "Completion Rate" },
        { value: "5000+", label: "Students Enrolled" },
        { value: "200+", label: "Courses Available" }
      ]
    },
    {
      id: 6,
      title: "Financial Dashboard",
      description: "A comprehensive financial management dashboard with real-time market data, portfolio tracking, and risk analysis.",
      fullDescription: `Built a sophisticated financial management platform that provides real-time market data, portfolio analysis, and comprehensive risk assessment tools. The platform integrates with multiple financial data providers to deliver accurate and timely information for investment decisions.\n\nThe system handles complex financial calculations, supports multiple asset classes, and provides advanced charting and analysis tools that help users make informed investment decisions.`,
      image: "https://images.pixabay.com/photo/2016/11/27/21/42/stock-1863880_1280.jpg?w=800&h=600&fit=crop",
      technologies: ["React", "Node.js", "Redis", "WebSocket", "Chart.js"],
      category: "Finance",
      status: "Completed",
      timeline: "6 months",
      teamSize: "5 developers",
      role: "Frontend Developer",
      year: "2023",
      featured: false,
      liveUrl: "https://finance-dashboard-demo.com",
      challenge: "Handling real-time financial data streams while providing complex calculations and visualizations without impacting performance, especially during high-volatility market periods.",
      solution: "Implemented efficient data streaming with WebSockets, used Redis for caching frequently accessed data, and optimized chart rendering with virtualization techniques for handling large datasets.",
      features: [
        "Real-time market data",
        "Portfolio management",
        "Risk analysis tools",
        "Advanced charting",
        "Alert system",
        "Performance tracking",
        "Multi-currency support",
        "Export capabilities"
      ],
      results: [
        { value: "99.5%", label: "Data Accuracy" },
        { value: "<100ms", label: "Update Latency" },
        { value: "1000+", label: "Active Traders" }
      ]
    }
  ];

  // Extract filter options
  const filterOptions = useMemo(() => {
    const technologies = [...new Set(projects.flatMap(p => p.technologies))]?.sort();
    const categories = [...new Set(projects.map(p => p.category))]?.sort();
    const statuses = [...new Set(projects.map(p => p.status))]?.sort();
    
    return { technologies, categories, statuses };
  }, [projects]);

  // Filter projects based on search and filters
  const filteredProjects = useMemo(() => {
    return projects?.filter(project => {
      // Search filter
      const matchesSearch = !searchQuery || 
        project?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        project?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        project?.technologies?.some(tech => tech?.toLowerCase()?.includes(searchQuery?.toLowerCase()));

      // Technology filter
      const matchesTechnology = activeFilters?.technology?.length === 0 ||
        activeFilters?.technology?.some(tech => project?.technologies?.includes(tech));

      // Category filter
      const matchesCategory = activeFilters?.category?.length === 0 ||
        activeFilters?.category?.includes(project?.category);

      // Status filter
      const matchesStatus = activeFilters?.status?.length === 0 ||
        activeFilters?.status?.includes(project?.status);

      return matchesSearch && matchesTechnology && matchesCategory && matchesStatus;
    });
  }, [projects, searchQuery, activeFilters]);

  // Get featured project
  const featuredProject = projects?.find(p => p?.featured);

  // Calculate stats
  const stats = {
    totalProjects: projects?.length,
    liveProjects: projects?.filter(p => p?.status === 'Live')?.length,
    technologies: filterOptions?.technologies?.length,
    clients: 25
  };

  const handleFilterChange = (filterType, value) => {
    setActiveFilters(prev => ({
      ...prev,
      [filterType]: prev?.[filterType]?.includes(value)
        ? prev?.[filterType]?.filter(item => item !== value)
        : [...prev?.[filterType], value]
    }));
  };

  const handleClearFilters = () => {
    setActiveFilters({
      technology: [],
      category: [],
      status: []
    });
    setSearchQuery('');
  };

  const handleViewDetails = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <>
      <Helmet>
        <title>Projects - Ankit Jangid | Full Stack Developer Portfolio</title>
        <meta name="description" content="Explore my portfolio of web applications, mobile apps, and software solutions. See detailed case studies, technologies used, and project outcomes." />
        <meta name="keywords" content="projects, portfolio, web development, full stack, React, Node.js, case studies" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-20">
          {/* Hero Section */}
          <section className="py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <motion.div
                className="text-center mb-16"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center justify-center space-x-2 mb-4">
                  <Icon name="FolderOpen" size={32} className="text-primary" />
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-gradient">
                    My Projects
                  </h1>
                </div>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  A showcase of innovative solutions, technical expertise, and creative problem-solving. 
                  Each project represents a unique challenge overcome through thoughtful design and robust development.
                </p>
              </motion.div>

              {/* Project Stats */}
              <ProjectStats stats={stats} />

              {/* Featured Project */}
              {featuredProject && (
                <FeaturedProject 
                  project={featuredProject} 
                  onViewDetails={handleViewDetails}
                />
              )}

              {/* Filter Section */}
              <ProjectFilter
                filters={filterOptions}
                activeFilters={activeFilters}
                onFilterChange={handleFilterChange}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onClearFilters={handleClearFilters}
              />

              {/* Results Header */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-heading font-bold text-foreground">
                    All Projects
                  </h2>
                  <p className="text-muted-foreground mt-1">
                    {filteredProjects?.length} project{filteredProjects?.length !== 1 ? 's' : ''} found
                  </p>
                </div>
                
                {/* View Toggle - Future enhancement */}
                <div className="hidden sm:flex items-center space-x-2 bg-muted rounded-lg p-1">
                  <button className="px-3 py-2 rounded-md bg-card text-foreground shadow-sm">
                    <Icon name="Grid3X3" size={16} />
                  </button>
                  <button className="px-3 py-2 rounded-md text-muted-foreground hover:text-foreground transition-colors">
                    <Icon name="List" size={16} />
                  </button>
                </div>
              </div>

              {/* Projects Grid */}
              {filteredProjects?.length > 0 ? (
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  {filteredProjects?.map((project, index) => (
                    <motion.div
                      key={project?.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <ProjectCard
                        project={project}
                        onViewDetails={handleViewDetails}
                      />
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  className="text-center py-16"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <Icon name="Search" size={64} className="text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                    No projects found
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Try adjusting your search criteria or clearing the filters
                  </p>
                  <Button
                    variant="outline"
                    iconName="RotateCcw"
                    iconPosition="left"
                    onClick={handleClearFilters}
                  >
                    Clear Filters
                  </Button>
                </motion.div>
              )}
            </div>
          </section>

          {/* Call to Action */}
          <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl font-heading font-bold text-foreground mb-4">
                  Ready to Start Your Next Project?
                </h2>
                <p className="text-xl text-muted-foreground mb-8">
                  Let's collaborate to bring your ideas to life with innovative solutions and cutting-edge technology.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <Button
                    variant="default"
                    size="lg"
                    iconName="MessageCircle"
                    iconPosition="left"
                    onClick={() => window.location.href = '/contact'}
                  >
                    Start a Conversation
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    iconName="FileText"
                    iconPosition="left"
                    onClick={() => window.location.href = '/resume'}
                  >
                    View Resume
                  </Button>
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        {/* Project Modal */}
        <ProjectModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      </div>
    </>
  );
};

export default Projects;