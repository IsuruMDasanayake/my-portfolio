# Isuru M. Dasanayake - Portfolio Website

## 🎯 Project Overview

A modern, elegant, and unique portfolio website built with React and Tailwind CSS, showcasing Isuru's full-stack development skills and creative interests. The design features a fresh emerald, rose, and violet color palette that stands out from typical portfolio themes.

## ✨ Key Features

### 🎨 Design & User Experience
- **Unique Color Palette**: Emerald, rose, and violet gradient theme
- **Dark/Light Mode**: Seamless theme switching with system preference detection
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Floating elements, hover effects, and scroll-triggered animations
- **Glass Effect UI**: Modern backdrop blur effects throughout the interface

### 🧭 Navigation
- **Sticky Navbar**: Auto-hides on scroll down, reappears on scroll up
- **Mobile-Friendly**: Hamburger menu with smooth animations
- **Smooth Scrolling**: Seamless navigation between sections
- **Scroll-to-Top**: Floating button for easy navigation

### 📱 Sections

#### 🏠 Hero Section
- Large gradient typography with animated role switching
- Dynamic background with floating elements
- Call-to-action buttons with hover effects
- Floating icons representing different skills

#### 👨‍💻 About Section
- Comprehensive personal introduction
- Animated skill bars with percentage indicators
- Education and interests cards
- Featured project highlight (UniAds Platform)
- Resume download functionality

#### 🚀 Projects Section
- Grid layout with hover effects
- Detailed project cards featuring:
  - UniAds Platform (Laravel-based with premium features)
  - PixelPlay Gaming Hub (Content management system)
  - E-Commerce API (RESTful backend)
  - Photography Portfolio (Frontend showcase)
- Technology stack indicators
- Live demo and code repository links
- Project statistics and key features

#### 🎮 YouTube Section (PixelPlay)
- Channel statistics dashboard
- Category filtering (All Videos, GTA V, Assassin's Creed, Ghost of Tsushima)
- Video grid with thumbnails and metadata
- Interactive video cards with play buttons
- Subscribe call-to-action

#### 📧 Contact Section
- Comprehensive contact form with validation
- Contact information cards
- Social media links (GitHub, LinkedIn, YouTube, Instagram, Twitter)
- Quick response promise
- Final call-to-action for project collaboration

## 🛠️ Technical Implementation

### Frontend Stack
- **React 18**: Modern component-based architecture
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first styling framework
- **Lucide React**: Beautiful icon library
- **Framer Motion**: Smooth animations and transitions

### Custom Features
- **Theme System**: Context-based dark/light mode with localStorage persistence
- **Responsive Navigation**: Auto-hiding navbar with mobile hamburger menu
- **Scroll Animations**: Intersection Observer for skill bar animations
- **Glass Effects**: Custom backdrop blur utilities
- **Gradient Text**: Multi-color gradient text effects
- **Hover Animations**: Lift and glow effects throughout

### Code Organization
```
src/
├── components/
│   ├── layout/
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   └── ScrollToTop.jsx
│   ├── sections/
│   │   ├── HeroSection.jsx
│   │   ├── AboutSection.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── YouTubeSection.jsx
│   │   └── ContactSection.jsx
│   └── ui/
│       └── button.jsx
├── hooks/
│   └── useTheme.jsx
├── App.jsx
├── App.css
└── main.jsx
```

## 🎨 Design System

### Color Palette
- **Primary**: Emerald (oklch(0.55 0.18 160))
- **Secondary**: Rose (oklch(0.65 0.15 350))
- **Accent**: Violet (oklch(0.6 0.2 280))
- **Background**: Dynamic based on theme
- **Foreground**: High contrast text colors

### Typography
- **Headings**: Bold, large sizes with gradient effects
- **Body Text**: Readable with proper contrast ratios
- **Interactive Elements**: Hover states and transitions

### Animations
- **Float Animation**: Gentle up-down movement for background elements
- **Glow Effect**: Pulsing glow for call-to-action buttons
- **Hover Lift**: Scale and shadow effects on interactive cards
- **Skill Bars**: Progressive fill animations on scroll

## 🚀 Deployment

- **Local Development**: http://localhost:5173/
- **Production URL**: https://oopnglab.manus.space
- **Framework**: React with Vite build optimization
- **Hosting**: Manus deployment platform

## 📱 Responsive Design

The website is fully responsive across all device sizes:
- **Desktop**: Full layout with side-by-side sections
- **Tablet**: Adjusted grid layouts and spacing
- **Mobile**: Stacked layouts with hamburger navigation

## 🎯 Unique Selling Points

1. **Fresh Design**: Avoided typical blue/gray portfolios with vibrant emerald-rose-violet palette
2. **Creative Animations**: Floating elements, gradient text, and smooth transitions
3. **Comprehensive Content**: Showcases both technical skills and creative interests
4. **Professional Polish**: Glass effects, hover states, and micro-interactions
5. **Personal Branding**: Reflects Isuru's personality as both developer and content creator

## 🔧 Future Enhancements

- Blog section for technical articles
- Project case studies with detailed breakdowns
- Interactive skill demonstrations
- Real YouTube API integration
- Contact form backend integration
- SEO optimization and meta tags
- Performance optimization and lazy loading

## 📊 Performance Features

- **Fast Loading**: Vite optimization and modern build tools
- **Smooth Animations**: Hardware-accelerated CSS transitions
- **Responsive Images**: Optimized for different screen sizes
- **Clean Code**: Modular component architecture
- **Accessibility**: Proper semantic HTML and ARIA labels

This portfolio successfully showcases Isuru M. Dasanayake as a skilled full-stack developer with creative flair, featuring a unique design that stands out in the competitive developer portfolio space.
