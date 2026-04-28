# TheArtsOfRomance - Luxury Wedding Landing Page

A premium, high-end luxury wedding landing page built with React.js, Tailwind CSS, and Framer Motion. Features smooth animations, elegant design, and a modern SaaS-inspired layout with romantic aesthetics.

## 🎨 Features

- **Modern Tech Stack**: React.js (functional components), Tailwind CSS, Framer Motion
- **Luxury Design**: Soft romantic aesthetics with premium feel
- **Smooth Animations**: Subtle fade-ins, slide-ups, and hover effects
- **Fully Responsive**: Mobile-first design approach
- **Component-Based**: Clean, modular architecture
- **Contact Form**: Integrated with EmailJS
- **SEO Optimized**: Meta tags and Schema.org markup

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies**
```bash
npm install
```

2. **Start development server**
```bash
npm run dev
```

3. **Build for production**
```bash
npm run build
```

4. **Preview production build**
```bash
npm run preview
```

## 📧 EmailJS Setup (Optional)

To enable the contact form:

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create a service and template
3. Update the following in `src/components/Contact.jsx`:
   - `YOUR_SERVICE_ID`
   - `YOUR_TEMPLATE_ID`
   - `YOUR_PUBLIC_KEY`

The form works in demo mode without EmailJS configuration.

## 🎨 Color Palette

- **Primary**: #9C27B0 (Purple)
- **Secondary**: #E91E63 (Pink)
- **Accent**: #D4537E (Rose)
- **Background**: #FFFFFF, #FDF7FB, #F8F8F8
- **Text**: #2C2C2C, #666

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky navigation
│   ├── Hero.jsx            # Hero section with CTA
│   ├── Stats.jsx           # Animated statistics
│   ├── About.jsx           # About section
│   ├── Services.jsx        # Services grid
│   ├── Process.jsx         # 3-step process
│   ├── Destinations.jsx    # Destination tags
│   ├── WhyUs.jsx           # USP section
│   ├── Testimonials.jsx    # Client testimonials
│   ├── FAQ.jsx             # Accordion FAQ
│   ├── Contact.jsx         # Contact form
│   └── Footer.jsx          # Footer
├── App.jsx                 # Main app component
├── main.jsx               # Entry point
└── index.css              # Global styles
```

## 🎯 Key Sections

1. **Hero** - Full-screen hero with floating animations
2. **Stats** - Count-up animation for key metrics
3. **About** - Brand story and mission
4. **Services** - 6 service cards with hover effects
5. **Process** - 3-step wedding planning process
6. **Destinations** - Interactive destination pills
7. **Why Us** - 5 unique selling points
8. **Testimonials** - Client reviews with carousel
9. **FAQ** - Accordion-style frequently asked questions
10. **Contact** - Form with validation + contact info
11. **Footer** - Links and credits

## 🎭 Animations

All animations use Framer Motion:
- Fade-in effects on scroll
- Slide-up transitions
- Staggered children animations
- Hover scale effects
- Smooth page transitions
- Count-up number animations

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Stacked layouts on mobile
- Optimized typography scaling

## 🖼️ Images

Replace placeholder images in components with your own:
- Hero section: `src/components/Hero.jsx`
- Use high-quality wedding photography
- Recommended: Unsplash, Pexels for stock images

## 🔧 Customization

### Fonts
- Headings: Cormorant Garamond (serif)
- Body: DM Sans (sans-serif)
- Configured in `tailwind.config.js`

### Colors
Update colors in `tailwind.config.js` under `theme.extend.colors`

### Content
Edit component files directly to update text, images, and structure

## 📄 License

Created by Devlofox | [devlofox.com](https://devlofox.com)

## 🌟 Credits

- Design & Development: Devlofox
- Fonts: Google Fonts
- Icons: React Icons
- Animations: Framer Motion
- Styling: Tailwind CSS

---

**Built with ❤️ for TheArtsOfRomance**
# TheArtofRomance-Landing-Page
