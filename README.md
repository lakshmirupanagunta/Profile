# Lakshmi's Life Journey - Personal Profile Website

A beautiful, responsive personal profile website showcasing Lakshmi's inspiring journey from zero experience to leading 50+ engineers. Built with vanilla HTML, CSS, and JavaScript for maximum compatibility and easy sharing.

## ✨ Features

- **Interactive Timeline**: Scroll through key life moments with smooth animations
- **Responsive Design**: Looks great on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional design with smooth transitions
- **Easy Customization**: Simple to update with your personal information
- **Fast Loading**: Lightweight and optimized for quick loading
- **SEO Ready**: Meta tags and structured content for better discoverability
- **GitHub Pages Ready**: Easy deployment for free hosting

## 🚀 Quick Start

1. **Customize the content**:
   - Edit `index.html` to update your name, bio, and contact information
   - Modify `script.js` to add your personal timeline stories
   - Update `styles.css` if you want to change colors or styling

2. **Add your photo**:
   - Replace the profile placeholder in the hero section with your actual photo
   - Or update the CSS to use a background image

3. **Deploy to GitHub Pages**:
   - Push this repository to GitHub
   - Go to Settings → Pages → Source: "Deploy from a branch"
   - Select "main" branch and "/ (root)" folder
   - Your site will be live at `https://yourusername.github.io/repository-name`

## 📝 Customization Guide

### Personal Information
Edit these sections in `index.html`:

- **Hero Section**: Update name, subtitle, and description
- **Contact Section**: Add your real email, phone, and location
- **Social Links**: Update social media URLs

### Timeline Stories
In `script.js`, modify the `timelineData` array:

```javascript
const timelineData = [
    {
        year: "1990",
        title: "My Birth Story",
        description: "Born in [City], [Country] to wonderful parents who..."
    },
    // Add more life events...
];
```

### Skills Section
Update the skill categories and tags in `index.html` to match your actual skills and interests.

### Styling
Modify `styles.css` to change:
- Color scheme (update the CSS variables)
- Fonts
- Layout spacing
- Animation timings

## 🛠️ Development

To run locally for development:

1. Open `index.html` directly in your browser (no server needed)
2. Or use a local server: `python -m http.server 8000`
3. Visit `http://localhost:8000`

## 📱 Browser Compatibility

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

This is a personal website template. Feel free to fork and customize for your own use!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Made with ❤️ and lots of memories**

## Security Note

Passwords are encrypted locally with a master key. For production, ensure proper key management and consider additional security measures.