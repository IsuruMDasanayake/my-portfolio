import { useState, useEffect } from 'react'
import { ChevronDown, Code, Gamepad2, Camera } from 'lucide-react'
import { Button } from '../ui/button'

export default function HeroSection() {
  const [currentRole, setCurrentRole] = useState(0)
  const roles = [
    'Aspiring Full Stack Developer',
    'Freelance Wedding Photographer', 
    'Content Creator on Youtube',
    'Aspiring Full Stack Developer',
    'Freelance Wedding Photographer' 
  ]

  useEffect(() => {
  const interval = setInterval(() => {
    setCurrentRole((prev) => (prev + 1) % roles.length);
  }, 3000);
  return () => clearInterval(interval);
}, [roles.length]);

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 gradient-bg">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-float" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="relative z-10 text-center max-w-6xl mx-auto px-4">
        {/* Main heading with gradient text */}
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4">
            <span className="block gradient-text">Isuru M.</span>
            <span className="block gradient-text">Dasanayake</span>
          </h1>
          
          {/* Animated role text */}
          <div className="h-16 flex items-center justify-center">
            <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground font-medium">
              <span className="inline-block transition-all duration-500 ease-in-out">
                {roles[currentRole]}
              </span>
            </p>
          </div>
        </div>

        {/* Description */}
<p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
  Full-stack developer building modern web apps using 
  <span className="text-secondary font-semibold"> HTML</span>, 
  <span className="text-secondary font-semibold"> CSS</span>, and 
  <span className="text-secondary font-semibold"> JavaScript</span>, with frameworks like 
  <span className="text-secondary font-semibold"> Laravel</span> and 
  <span className="text-accent font-semibold"> React</span>. I also create cinematic gaming content on 
  <span className="text-primary font-semibold"> NeoCheckpoint</span>, where code meets creativity.
</p>


        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Button 
            size="lg" 
            className="px-8 py-4 text-lg font-semibold rounded-2xl hover-lift bg-destructive hover:bg-destructive/90 text-primary-foreground"
            onClick={scrollToProjects}
          >
            <Code className="w-5 h-5 mr-2" />
            Explore My Work
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="px-8 py-4 text-lg font-semibold rounded-2xl hover-lift border-2 border-primary text-foreground hover:bg-primary/10 hover:text-foreground"
            onClick={() => window.open('#contact', '_self')}
          >
            <Camera className="w-5 h-5 mr-2" />
            Let's Connect
          </Button>
        </div>

        {/* Floating icons */}
        <div className="relative">
          <div className="animate-float absolute -top-20 -left-20 opacity-20">
            <Code className="w-16 h-16 text-primary" />
          </div>
          <div className="animate-float absolute -top-16 -right-16 opacity-20" style={{animationDelay: '1s'}}>
            <Gamepad2 className="w-14 h-14 text-secondary" />
          </div>
          <div className="animate-float absolute -bottom-12 left-1/2 transform -translate-x-1/2 opacity-20" style={{animationDelay: '2s'}}>
            <Camera className="w-12 h-12 text-accent" />
          </div>
        </div>

        {/* Scroll indicator */}
        {/* <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button 
            onClick={scrollToAbout}
            className="p-2 rounded-full hover:bg-primary/10 transition-colors"
          >
            <ChevronDown className="w-6 h-6 text-muted-foreground" />
          </button>
        </div> */}
      </div>
    </section>
  )
}

