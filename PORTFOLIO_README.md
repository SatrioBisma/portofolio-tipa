# Premium Developer Portfolio

A modern, responsive developer portfolio built with Next.js, React, Tailwind CSS, and Framer Motion. Features a cosmic dark theme with glassmorphism effects and smooth animations.

## Features

- **Modern Design**: Cosmic dark theme with electric blue/cyan accents and glassmorphism effects
- **Smooth Animations**: Framer Motion animations for scroll reveals, hover effects, and transitions
- **Responsive Layout**: Mobile-first design that works seamlessly on all screen sizes
- **Accessibility**: Semantic HTML, proper heading hierarchy, alt text, and ARIA labels
- **Performance**: Optimized images, lazy loading, and efficient animations
- **SEO Optimized**: Proper metadata, Open Graph tags, and structured content

## Sections

1. **Navigation** - Sticky header with smooth scrolling and mobile hamburger menu
2. **Hero** - Eye-catching introduction with profile image and call-to-action buttons
3. **About** - Personal bio and key specialties
4. **Tech Stack** - Grid of technologies and skills with hover effects
5. **Featured Projects** - Showcase of 3 key projects with descriptions and tags
6. **Experience** - Timeline view of work history and achievements
7. **Contact** - Social links and email contact options
8. **Footer** - Quick links and copyright information

## Customization

### Update Content

Edit the following files to customize content:
- `components/hero.tsx` - Hero section text and images
- `components/about.tsx` - About section content
- `components/featured-projects.tsx` - Projects showcase
- `components/experience.tsx` - Work experience timeline
- `components/contact.tsx` - Contact information and social links

### Modify Styling

The theme is defined in `app/globals.css`:
- Color variables in `:root` and `.dark` sections
- Glassmorphism classes in `@layer components`
- Customize the cosmic colors (deep navy, electric blue/cyan)

### Add Profile Image

Replace `/public/profile.jpg` with your own professional portrait image.

## Tech Stack

- **Framework**: Next.js 16
- **UI Library**: React 19.2
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion 11
- **Icons**: Lucide React
- **Font**: Geist (Google Fonts)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## Deployment

Deploy to Vercel with a single click or use:

```bash
npm run build
npm start
```

## Performance Tips

- Use Vercel Analytics to monitor performance
- Optimize images using Next.js Image component
- Leverage Tailwind's purging for minimal CSS
- Use dynamic imports for heavy components

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT
