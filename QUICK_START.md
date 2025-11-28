# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start the Development Server
```bash
npm run dev
```
The app will automatically open at `http://localhost:5173`

### Step 3: Start Developing
Edit files in `src/` and watch the changes live!

---

## 📋 What You Have

✅ **5 Complete Pages**
- Home (hero section with stats)
- Projects (filterable grid)
- Project Details (individual project view)
- About (bio, education, experience, skills)
- Contact (form with email integration)

✅ **Features**
- Dark/Light mode toggle
- Responsive mobile navigation
- Search and filter projects
- Smooth animations and transitions
- Modern Material UI design
- Social media links

✅ **4 Sample Projects** (from your resume)
1. E-commerce Web Application (Spring Boot, Microservices)
2. Social Media Integration Web App (HTML, CSS, PHP, MySQL)
3. Banking System Console Application (Core Java, MySQL)
4. MVC Web Application (Servlets, JSP, JDBC)

---

## 🎨 Customize Your Portfolio

### 1. Update Your Information
Edit `src/data/projectsData.js`:
- Change project details, images, and links
- Update your skills and technologies
- Modify stats and descriptions

### 2. Change Colors & Theme
Edit `src/theme/theme.js`:
```javascript
primary: {
  main: '#1976d2',  // Change to your color
  light: '#42a5f5',
  dark: '#1565c0',
},
secondary: {
  main: '#dc004e',  // Change to your color
  ...
}
```

### 3. Update Contact Information
Edit `src/pages/Contact.jsx`:
- Change email: `ajaygoudar21@gmail.com`
- Change phone: `+91 9353794677`
- Add social media links

### 4. Add More Projects
In `src/data/projectsData.js`, add to the `projectsData` array:
```javascript
{
  id: 5,
  title: 'Your Project',
  description: 'Short description',
  longDescription: 'Detailed description',
  technologies: ['React', 'Node.js'],
  tags: ['Web', 'Full-Stack'],
  featured: true,
  year: 2024,
  image: 'image-url',
  repo: 'github-url',
  demo: 'demo-url',
}
```

---

## 📦 Project Structure

```
portfolio/
├── src/
│   ├── components/        # Reusable components
│   ├── pages/            # Page components
│   ├── data/             # Project & skills data
│   ├── theme/            # MUI theme
│   ├── App.jsx           # Main app
│   └── index.css         # Global styles
├── public/               # Static files
└── package.json          # Dependencies
```

---

## 🚢 Deploy Your Portfolio

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
1. Build the project: `npm run build`
2. Drag & drop the `dist` folder to Netlify

### Deploy to GitHub Pages
Update `vite.config.js`:
```javascript
export default {
  base: '/your-repo-name/',
  // ... other config
}
```

---

## 💡 Tips

- **Dark Mode**: Click the sun/moon icon in navbar
- **Mobile Friendly**: Responsive on all devices
- **Search Projects**: Use search bar to find projects
- **Filter by Tech**: Select technology from dropdown
- **Contact Form**: Clicks "Send" to open your email client

---

## ❓ Need Help?

- Check `README.md` for detailed documentation
- Edit `src/data/projectsData.js` to customize projects
- Modify `src/theme/theme.js` for colors
- Visit [MUI Documentation](https://mui.com/) for component customization

---

## 🎯 Next Steps

1. ✅ Install & run: `npm install && npm run dev`
2. ✅ Update your info in `src/data/projectsData.js`
3. ✅ Customize colors in `src/theme/theme.js`
4. ✅ Update contact details in `src/pages/Contact.jsx`
5. ✅ Add project images and links
6. ✅ Deploy to Vercel or Netlify

Happy coding! 🚀
