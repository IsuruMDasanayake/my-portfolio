import { useState, useEffect, useRef } from 'react'
import { Download, MapPin, GraduationCap, Heart, Code2, Database, Palette, Globe } from 'lucide-react'
import { Button } from '../ui/button'

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  const skills = [
    { name: 'Laravel', level: 75, icon: Code2, color: 'text-red-500' },
    { name: 'React', level: 50, icon: Globe, color: 'text-blue-500' },
    { name: 'REST APIs', level: 40, icon: Database, color: 'text-green-500' },
    { name: 'Stripe Integration', level: 65, icon: Palette, color: 'text-purple-500' },
    { name: 'Full Stack Development', level: 72, icon: Code2, color: 'text-orange-500' },
    { name: 'Content Creation', level: 80, icon: Palette, color: 'text-pink-500' }
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const downloadResume = () => {
    // Placeholder for resume download
    alert('Resume download would be implemented here!')
  }

  return (
    <section id="about" ref={sectionRef} className="min-h-screen py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - About content */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              About <span className="gradient-text">Me</span>
            </h2>
            
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
    Hey there! I'm <span className="text-primary font-semibold">Isuru M. Dasanayake</span>, 
    a passionate full-stack developer focused on delivering impactful, user-centric digital solutions.
    I thrive on building products that blend strong functionality with clean, modern design.
  </p>

  <p>
    My tech stack includes <span className="text-secondary font-semibold">HTML</span>,{' '}
    <span className="text-secondary font-semibold">CSS</span>, and{' '}
    <span className="text-secondary font-semibold">JavaScript</span>, with frameworks like{' '}
    <span className="text-accent font-semibold">Laravel</span> for backend development and{' '}
    <span className="text-primary font-semibold">React</span> for dynamic, interactive interfaces. 
    I'm also skilled in building REST APIs and integrating payment systems like Stripe.
  </p>

  <p>
    Outside of coding, I’m the creator behind the{' '}
    <span className="text-secondary font-semibold">NeoCheckpoint</span> YouTube channel, where I share cinematic gaming content 
    from titles like GTA V, Assassin’s Creed, and Ghost of Tsushima. I'm also a passionate photographer who loves exploring new perspectives 
    through the lens.
  </p>
            </div>

            {/* Info cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
              <div className="glass-effect p-4 rounded-2xl hover-lift">
                <div className="flex items-center space-x-3">
                  <GraduationCap className="w-6 h-6 text-primary" />
                  <div>
                    <p className="font-semibold">Education</p>
                    <p className="text-sm text-muted-foreground">Pursuing a degree in IT</p>
                  </div>
                </div>
              </div>
              
              <div className="glass-effect p-4 rounded-2xl hover-lift">
                <div className="flex items-center space-x-3">
                  <Heart className="w-6 h-6 text-secondary" />
                  <div>
                    <p className="font-semibold">Interests</p>
                    <p className="text-sm text-muted-foreground">Gaming & Photography</p>
                  </div>
                </div>
              </div>
            </div>

            <Button
  asChild
  size="lg"
  className="px-8 py-4 text-lg font-semibold rounded-2xl hover-lift bg-chart-3 hover:bg-chart-3/90 text-primary-foreground"
>
  <a href="/IsuruMDasanayake.pdf" download>
    <Download className="w-5 h-5 mr-2" />
    Download Resume
  </a>
</Button>

          </div>

          {/* Right side - Skills */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <h3 className="text-3xl font-bold mb-8 text-center">
              <span className="gradient-text">Skills & Expertise</span>
            </h3>
            
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={skill.name} className="group">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <skill.icon className={`w-5 h-5 ${skill.color}`} />
                      <span className="font-semibold">{skill.name}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{skill.level}%</span>
                  </div>
                  
                  <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full transition-all duration-1000 ease-out ${
                        isVisible ? 'opacity-100' : 'opacity-0'
                      }`}
                      style={{ 
                        width: isVisible ? `${skill.level}%` : '0%',
                        transitionDelay: `${index * 200 + 500}ms`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Featured project highlight */}
            <div className="mt-12 p-6 glass-effect rounded-2xl hover-lift">
              <h4 className="text-xl font-bold mb-3 gradient-text">Featured Project</h4>
              <h5 className="text-lg font-semibold mb-2">UniAds Platform</h5>
              <p className="text-muted-foreground mb-4">
                UniAds empowers institutes with subscription management, real-time insights, student applications, and streamlined event handling — all in one place.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Laravel', 'MySQL', 'Stripe', 'PHP', 'Javascript'].map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

