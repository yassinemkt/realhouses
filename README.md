# RealHouses - Luxury Real Estate Website

A modern, fully responsive luxury real estate website built with HTML5, CSS3, and vanilla JavaScript.

## Features

- **Responsive Design**: Mobile-first approach with breakpoints for all devices
- **Dark & Light Mode**: Toggle between themes with persistent localStorage
- **Admin Panel**: Secure property management system with login (admin/admin123)
- **Property Management**: Add, edit, and delete properties dynamically
- **Smooth Animations**: CSS animations with IntersectionObserver for scroll effects
- **Mouse Tracking Effects**: Interactive glow effects on property cards
- **Contact Form**: Fully functional contact form with validation
- **Properties Page**: Dedicated page with filtering system

## Tech Stack

- HTML5 (Semantic Markup)
- CSS3 (Variables, Animations, Responsive Design)
- Vanilla JavaScript (No dependencies)
- localStorage (Data persistence)
- Google Fonts (Poppins)

## Project Structure

```
inspiratie/
├── index.html           # Main homepage
├── admin.html           # Admin panel for property management
├── properties.html      # Properties showcase page
├── style.css            # All styling and animations
├── admin-loader.js      # Dynamic property loader
├── package.json         # Project metadata
├── vercel.json          # Vercel deployment config
└── Images/
    ├── hero.jpg         # Hero background image
    ├── Haag.jpg         # Den Haag villa
    └── Amsterdam.png    # Amsterdam penthouse
```

## Getting Started

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm start
```

Visit `http://localhost:8080` in your browser.

### Admin Panel

- **URL**: `/admin.html`
- **Username**: admin
- **Password**: admin123

## Features

### Admin Panel
- Add new properties with images
- Edit existing properties
- Delete properties
- All data stored in localStorage

### Light/Dark Mode
- Toggle in navigation bar
- Preference saved to localStorage
- Smooth transitions

### Responsive Design
- Mobile: 480px and below
- Tablet: 768px to 1023px
- Desktop: 1024px and above

## Color Scheme

### Dark Mode
- Black: #0A0A0A
- Mid: #141414
- Gold: #D4AF37
- Gold Dark: #B38E2D
- Text: #EDEDED

### Light Mode
- White: #FFFFFF
- Light Gray: #F5F5F5
- Muted Gold: #C9A961
- Dark Text: #1a1a1a

## Deployment

### Deploy to Vercel

1. Push your code to GitHub:
```bash
git push origin main
```

2. Go to [Vercel](https://vercel.com) and connect your GitHub repository

3. Vercel will automatically deploy your site

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Zero external dependencies
- Lightweight CSS animations
- Optimized image assets
- Minimal JavaScript footprint

## License

MIT License - feel free to use for commercial projects

## Contact

For inquiries, visit the contact page or email us through the website.
