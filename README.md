# Ajay S Gowda - Portfolio

A modern, professional portfolio web application showcasing Java development projects and skills. Built with **Vite + React + Material UI v5** with a focus on responsive design, dark/light mode support, and smooth animations.

## Features

✨ **Modern Design**
- Clean, professional UI with gradient accents
- Dark/light mode toggle
- Fully responsive (mobile-first approach)
- Smooth animations with Framer Motion

📱 **Pages**
- **Home**: Hero section with CTA buttons and stats
- **Projects**: Filterable project grid with search and sorting
- **Project Details**: Detailed view with full descriptions and tech stack
- **About**: Bio, education, experience, and skills section
- **Contact**: Contact form and social links
- **Navigation**: Sticky navbar with mobile drawer menu
- **Footer**: Social links and quick navigation

🎨 **Components**
- Responsive MUI Cards with hover effects
- Tech stack chips and filtering
- Custom theme with primary/secondary colors
- Reusable layout wrapper with page transitions

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite 5
- **UI Library**: Material UI v5
- **Routing**: React Router v6
- **Animations**: Framer Motion
- **Styling**: MUI System + Custom CSS

## Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Navigation with theme toggle
│   │   ├── Footer.jsx           # Footer with social links
│   │   └── Layout.jsx           # Page transition wrapper
│   ├── pages/
│   │   ├── Home.jsx             # Hero section
│   │   ├── Projects.jsx         # Projects grid with filters
│   │   ├── ProjectDetails.jsx   # Individual project page
│   │   ├── About.jsx            # About & skills section
│   │   └── Contact.jsx          # Contact form
│   ├── data/
│   │   └── projectsData.js      # Projects and skills data
│   ├── theme/
│   │   └── theme.js             # MUI theme customization
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── public/                      # Static assets
├── index.html                   # HTML template
├── vite.config.js              # Vite configuration
├── package.json                # Dependencies
└── README.md                   # This file
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The app will open automatically at `http://localhost:5173`

3. **Build for Production**
   ```bash
   npm run build
   ```
   Creates optimized build in `dist/` folder

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## Customization

### Update Personal Information
Edit `src/data/projectsData.js`:
- Modify project details, images, and links
- Update skills and technologies
- Change stats and descriptions

### Customize Theme
Edit `src/theme/theme.js`:
- Primary/secondary colors in `palette`
- Typography settings (fonts, sizes)
- Component styles (buttons, cards, etc.)
- Dark/light mode configurations

### Update Contact Information
Edit `src/pages/Contact.jsx`:
- Change email, phone, location
- Update social media links
- Modify form submission behavior

### Add New Projects
In `src/data/projectsData.js`, add to `projectsData` array:
```javascript
{
  id: 5,
  title: 'Project Name',
  description: 'Short description',
  longDescription: 'Detailed description',
  technologies: ['Tech1', 'Tech2'],
  tags: ['Tag1', 'Tag2'],
  featured: true,
  year: 2024,
  image: 'image-url',
  repo: 'github-url',
  demo: 'demo-url',
}
```

## Features Implemented

✅ Responsive grid layout for projects
✅ Search and filter functionality
✅ Dynamic sorting (featured, newest)
✅ Dark/light mode with smooth transitions
✅ Smooth page transitions with Framer Motion
✅ Hover animations on cards and buttons
✅ Mobile-friendly navigation drawer
✅ Contact form with mailto integration
✅ Project detail pages with related projects
✅ MUI theme customization
✅ Modern gradient accents
✅ Sticky navigation bar

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Performance

- **Optimized bundle size** with Vite
- **Fast development experience** with HMR
- **Production-ready** build configuration
- **Smooth animations** with Framer Motion

## Future Enhancements

- Blog/articles section
- Testimonials carousel
- Analytics integration
- SEO optimization
- Service worker for offline access
- Email backend integration

## License

This project is open source and available for personal use.

## Contact

📧 **Email**: ajaygoudar21@gmail.com
📱 **Phone**: +91 9353794677
📍 **Location**: Dharwad, Karnataka, India

---

Built with ❤️ using React + Material UI
