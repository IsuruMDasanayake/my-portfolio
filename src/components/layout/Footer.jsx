import { Github, Linkedin, Youtube, Instagram, Twitter, Facebook} from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: 'GitHub',
      icon: Github,
      url: 'https://github.com/IsuruMDasanayake',
      color: 'hover:text-gray-400'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://www.linkedin.com/in/isuru-m-dasanayake-a46aa821b',
      color: 'hover:text-blue-500'
    },
    {
      name: 'YouTube',
      icon: Youtube,
      url: 'https://youtube.com/@neocheckpoint279',
      color: 'hover:text-red-500'
    },
    {
      name: 'Instagram',
      icon: Instagram,
      url: 'https://instagram.com/isuru_m_dasanayake',
      color: 'hover:text-pink-500'
    },
    {
      name: 'Facebook',
      icon: Facebook,
      url: 'https://www.facebook.com/share/1EYQxmCp6Y/?mibextid=wwXIfr',
      color: 'hover:text-blue-400'
    }
  ]

  return (
    <footer className="bg-card py-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center space-x-6 mb-8">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-muted-foreground transition-colors duration-300 ${link.color}`}
            >
              <link.icon className="w-7 h-7" />
            </a>
          ))}
        </div>
        <p className="text-muted-foreground text-sm">
          &copy; {currentYear} Isuru M. Dasanayake. All rights reserved.
        </p>
        <p className="text-muted-foreground text-xs mt-2">
          Built with ❤️ by Isuru M. Dasanayake
        </p>
      </div>
    </footer>
  )
}

