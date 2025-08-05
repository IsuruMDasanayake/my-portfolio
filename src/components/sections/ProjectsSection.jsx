import { useState } from 'react'
import { ExternalLink, Github, Star, Users, Calendar, Code, Database, Palette, Globe, Smartphone, CreditCard } from 'lucide-react'
import { Button } from '../ui/button'

export default function ProjectsSection() {
  const [hoveredProject, setHoveredProject] = useState(null)

  const projects = [
    {
      id: 1,
      title: 'UniAds',
      description: 'UniAds is an online platform designed to help educational institutes promote their courses, events, and announcements efficiently. It offers tools for managing subscriptions, tracking student applications, and analyzing engagement—all in one easy-to-use system.',
      image: `${import.meta.env.BASE_URL}images/projects/uniads.jpg`,
      technologies: ['Laravel', 'MySQL', 'Stripe', 'Chart.js', 'PHP'],
      features: ['Institute Profiles','Premium Subscriptions', 'Analytics Dashboard', 'Event Management', 'Course Applications', 'User Management'],
      status: 'Featured',
      category: 'Full Stack',
      liveUrl: '#',
      githubUrl: 'https://github.com/IsuruMDasanayake/UniAdsN',
      stats: {  }
    },
    {
      id: 2,
      title: 'Online Photography Booking System for Real Client',
      description: 'The Online Photography Booking System is a web application designed to streamline the process of scheduling and managing photography sessions of Saumya Wijewardena Photography. It allows clients to browse photography packages, check availability, and book appointments online, while the photographer can manage bookings, communicate with clients, and track schedules efficiently—all from a centralized platform.',
      image: `${import.meta.env.BASE_URL}images/projects/photographybooking.jpg`,
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      features: ['Real-Time Booking System', 'Package & Service Management', 'Admin Dashboard', 'Calendar & Schedule Management'],
      status: 'Active',
      category: 'Booking Management',
      liveUrl: '#',
      githubUrl: '#',
      stats: {  }
    },
    {
      id: 3,
      title: 'Employee Payroll & Attendance Management System',
      description: 'The Employee Payroll & Attendance Management System is a web-based platform designed to streamline HR operations within an organization. It allows admins to manage employee records, track daily attendance, calculate salaries, and generate payroll reports automatically.',
      image: `${import.meta.env.BASE_URL}images/projects/empsystem.jpg`,
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      features: ['Employee Attendance Tracking', 'Salary & Payroll Generation', 'Payslip Generation', 'Employee Profile Management'],
      status: 'Completed',
      
      liveUrl: '#',
      githubUrl: '#',
      stats: {  }
    },
    {
      id: 4,
      title: 'Inventory Management System - Java Servlet',
      description: 'The Inventory Management System is a Java Servlet-based web application designed to efficiently manage stock, suppliers, and product movement within a business. It offers a lightweight and reliable solution for small to medium enterprises to monitor inventory levels, reduce manual tracking, and ensure timely restocking.',
      image: `${import.meta.env.BASE_URL}images/projects/inventory.png`,
      technologies: ['Java', 'Java Servlet', 'MySQL'],
      features: ['Product & Stock Management', 'Supplier and Category Management', 'Stock Reporting', 'Admin Authentication'],
      status: 'Completed',
      
      liveUrl: '#',
      githubUrl: '#',
      stats: {  }
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'Featured': return 'bg-primary text-primary-foreground'
      case 'Active': return 'bg-secondary text-secondary-foreground'
      case 'Live': return 'bg-accent text-accent-foreground'
      default: return 'bg-muted text-muted-foreground'
    }
  }

  const getTechIcon = (tech) => {
    const icons = {
      'Laravel': Code,
      'React': Globe,
      'MySQL': Database,
      'PostgreSQL': Database,
      'MongoDB': Database,
      'Stripe': CreditCard,
      'Tailwind': Palette,
      'Node.js': Code,
      'Bootstrap': Palette,
      'Framer Motion': Smartphone
    }
    return icons[tech] || Code
  }

  return (
    <section id="projects" className="py-20 gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Showcasing my passion for creating innovative web solutions that solve real-world problems 
            and deliver exceptional user experiences.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative glass-effect rounded-3xl overflow-hidden hover-lift transition-all duration-500"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Project Image */}
<div className="relative h-64 overflow-hidden">
  <img
    src={project.image}
    alt={project.title}
    className="absolute inset-0 w-full h-full object-cover z-0"
  />
  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
  <div className="absolute top-4 left-4 z-20">
    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
      {project.status}
    </span>
  </div>
  <div className="absolute top-4 right-4 z-20">
    <span className="px-3 py-1 bg-black/30 backdrop-blur-sm text-white rounded-full text-sm">
      {project.category}
    </span>
  </div>
</div>


              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 group-hover:gradient-text transition-all duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => {
                    const IconComponent = getTechIcon(tech)
                    return (
                      <span
                        key={tech}
                        className="flex items-center space-x-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                      >
                        <IconComponent className="w-3 h-3" />
                        <span>{tech}</span>
                      </span>
                    )
                  })}
                </div>

                {/* Features */}
                <div className="mb-4">
                  <h4 className="font-semibold mb-2 text-sm uppercase tracking-wide">Key Features</h4>
                  <div className="grid grid-cols-2 gap-1">
                    {project.features.map((feature) => (
                      <div key={feature} className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Star className="w-3 h-3 text-accent" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6 p-3 bg-muted/30 rounded-xl">
                  {Object.entries(project.stats).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="font-bold text-lg">{value}</div>
                      <div className="text-xs text-muted-foreground capitalize">{key}</div>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <Button 
                    className="flex-1 rounded-xl hover-lift bg-accent"
                    onClick={() => window.open(project.liveUrl, '_blank')}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex-1 rounded-xl hover-lift"
                    onClick={() => window.open(project.githubUrl, '_blank')}
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </Button>
                </div>
              </div>

              {/* Hover Effect Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 transition-opacity duration-300 ${
                hoveredProject === project.id ? 'opacity-100' : 'opacity-0'
              }`} />
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-lg text-muted-foreground mb-6">
            Interested in working together? Let's create something amazing!
          </p>
          <Button 
            size="lg" 
            className="px-8 py-4 text-lg font-semibold rounded-2xl hover-lift bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Users className="w-5 h-5 mr-2" />
            Start a Project
          </Button>
        </div>
      </div>
    </section>
  )
}

