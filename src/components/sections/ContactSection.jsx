import { useState } from 'react'
import { Mail, Phone, MapPin, Send, Github, Linkedin, Youtube, Instagram, Twitter, Facebook, MessageCircle } from 'lucide-react'
import { Button } from '../ui/button'
import emailjs from '@emailjs/browser'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
  e.preventDefault()
  setIsSubmitting(true)

  try {
    const result = await emailjs.send(
  'service_kioqt7u',      // ✅ service ID
  'template_4xpr0f2',     // ✅ template ID
  {
    from_name: formData.name,
    from_email: formData.email,
    subject: formData.subject,
    message: formData.message
  },
  'n4xhyVWHvQSMbrGgH' // ✅ public key
)

    alert('Message sent successfully!')
    setFormData({ name: '', email: '', subject: '', message: '' })
  } catch (error) {
    console.error('Email sending failed:', error)
    alert('Failed to send message. Please try again later.')
  }

  setIsSubmitting(false)
}

  const socialLinks = [
    { 
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://www.linkedin.com/in/isuru-m-dasanayake-a46aa821b',
      color: 'hover:text-blue-500',
      description: 'Professional network'
      
    },
    {
      name: 'GitHub',
      icon: Github,
      url: 'https://github.com/IsuruMDasanayake',
      color: 'hover:text-gray-400',
      description: 'Check out my code'
    },
    {
      name: 'YouTube',
      icon: Youtube,
      url: 'https://youtube.com/@neocheckpoint279',
      color: 'hover:text-red-500',
      description: 'NeoCheckpoint gaming content'
    },
    {
      name: 'Instagram',
      icon: Instagram,
      url: 'https://instagram.com/isuru_m_dasanayake',
      color: 'hover:text-pink-500',
      description: 'Professional Updates'
    },
    {
      name: 'Facebook',
      icon: Facebook,
      url: 'https://www.facebook.com/share/1EYQxmCp6Y/?mibextid=wwXIfr',
      color: 'hover:text-blue-400',
      description: 'Personal Updates'
    }
  ]

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'isurumadhuranga279@gmail.com',
      link: 'mailto:isurumadhuranga279@gmail.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+94761880279',
      link: 'tel:+94761880279'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Kurunegala, Sri Lanka',
      link: 'https://maps.google.com/?q=Kurunegala,Sri Lanka'
    }
  ]

  return (
    <section id="contact" className="py-20 gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to bring your ideas to life? Let's collaborate and create something amazing together. 
            I'm always excited to work on new projects and challenges.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <div className="glass-effect p-8 rounded-3xl hover-lift">
            <div className="flex items-center mb-6">
              <MessageCircle className="w-6 h-6 text-primary mr-3" />
              <h3 className="text-2xl font-bold">Send a Message</h3>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background/50 backdrop-blur-sm 
                             focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent 
                             transition-all duration-300"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background/50 backdrop-blur-sm 
                             focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent 
                             transition-all duration-300"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background/50 backdrop-blur-sm 
                           focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent 
                           transition-all duration-300"
                  placeholder="What's this about?"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background/50 backdrop-blur-sm 
                           focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent 
                           transition-all duration-300 resize-none"
                  placeholder="Tell me about your project or idea..."
                />
              </div>
              
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 text-lg font-semibold rounded-xl hover-lift bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                    Sending...
                  </div>
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Contact Info & Social Links */}
          <div className="space-y-8">
            {/* Contact Information */}
            <div className="glass-effect p-8 rounded-3xl hover-lift">
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <a
                    key={info.label}
                    href={info.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center p-4 rounded-xl hover:bg-primary/10 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mr-4 group-hover:bg-primary/20 transition-colors">
                      <info.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{info.label}</p>
                      <p className="text-muted-foreground">{info.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Social Media Links */}
            <div className="glass-effect p-8 rounded-3xl hover-lift">
              <h3 className="text-2xl font-bold mb-6">Connect With Me</h3>
              <div className="grid grid-cols-1 gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center p-4 rounded-xl hover:bg-primary/10 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 bg-muted/30 rounded-xl flex items-center justify-center mr-4 group-hover:bg-primary/20 transition-colors">
                      <social.icon className={`w-6 h-6 transition-colors ${social.color}`} />
                    </div>
                    <div>
                      <p className="font-medium">{social.name}</p>
                      <p className="text-sm text-muted-foreground">{social.description}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Response Promise */}
            <div className="glass-effect p-6 rounded-3xl text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-lg font-bold mb-2">Quick Response</h4>
              <p className="text-muted-foreground text-sm">
                I typically respond to messages within 24 hours. Looking forward to hearing from you!
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Start Your <span className="gradient-text">Next Project</span>?
            </h3>
            <p className="text-muted-foreground mb-6">
              Whether you need a full-stack web application, a stunning frontend, or want to collaborate 
              on something creative, I'm here to help bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="px-8 py-4 text-lg font-semibold rounded-2xl hover-lift bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={() => document.querySelector('#contact form input[name="name"]')?.focus()}
              >
                <Mail className="w-5 h-5 mr-2" />
                Start a Conversation
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="px-8 py-4 text-lg font-semibold rounded-2xl hover-lift border-2 border-primary text-foreground hover:bg-primary/10 hover:text-foreground"
                onClick={() => window.open('https://www.linkedin.com/in/isuru-m-dasanayake-a46aa821b', '_blank')}
              >
                <Linkedin className="w-5 h-5 mr-2" />
                Connect on LinkedIn
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

