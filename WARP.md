# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a static business website for **Trash Titans NYC**, a junk removal service operating across all five NYC boroughs. The site is hosted on GitHub Pages and uses a simple HTML/CSS/JavaScript architecture without any build tools or frameworks.

## Architecture

### Site Structure
- **Static Frontend**: Pure HTML, CSS, and vanilla JavaScript
- **No Build Process**: Direct file serving via GitHub Pages
- **Domain**: Custom domain `trashtitansnyc.com` via CNAME
- **Responsive Design**: Mobile-first approach with standard CSS

### Directory Organization
```
/
├── index.html              # Main landing page
├── booking.html           # Booking/scheduling page  
├── contact.html           # Contact information
├── pricing.html           # Pricing information
├── styles/
│   └── styles.css         # Main stylesheet
├── scripts/
│   ├── script.js          # Main interactive features (price calculator)
│   └── booking.js         # Booking form logic
├── calculator/            # Borough-specific price calculators
├── calendar/              # Calendar widget (placeholder)
├── seo-pages/            # Borough-specific landing pages
├── images/               # Truck photos and assets
└── CNAME                 # GitHub Pages custom domain
```

## Common Development Tasks

### Local Development
```powershell
# Serve locally using Python (if available)
python -m http.server 8000

# Or using Node.js if installed
npx serve .

# Open in browser
start http://localhost:8000
```

### Testing Changes
```powershell
# Validate HTML files
# No build process - direct file editing

# Test in multiple browsers for compatibility
# Focus on mobile responsiveness
```

### Deployment
```powershell
# Commit and push to main branch
git add .
git commit -m "Update site content"
git push origin main

# Changes automatically deploy to GitHub Pages
# Check deployment at https://trashtitansnyc.com
```

## Key Components

### Price Calculator Logic
- Located in `script.js` and `scripts/booking.js`
- Uses slider input to show different truck sizes and pricing
- Borough-specific calculators planned for `/calculator/` directory

### Booking System
- Form handling in `booking.js` 
- Currently uses placeholder crew assignment logic
- Stripe payment integration planned but not implemented

### SEO Pages
- Borough-specific pages in `/seo-pages/` for local search optimization
- Each page targets specific NYC borough keywords

## Content Management

### Adding New Borough Content
1. Create new HTML file in `seo-pages/[borough].html`
2. Update navigation links in main pages
3. Add corresponding calculator in `calculator/[borough].html`

### Image Management
- Store job photos in `/images/` directory
- Use descriptive filenames with borough prefixes (e.g., `bronx-truck-01.jpg`)
- Optimize images for web before adding

### Contact Information Updates
- Phone number: `1-347-321-4392` (appears in multiple files)
- Email: `info@trashtitans.com`
- Update across `index.html`, `contact.html`, and `booking.html`

## Development Notes

### Browser Compatibility
- Uses modern JavaScript (ES6+) - ensure compatibility with target browsers
- CSS uses flexbox - supported in all modern browsers
- No polyfills or transpilation currently in place

### Performance Considerations
- Static site loads quickly
- Images may need optimization for mobile users
- Consider lazy loading for gallery images

### Code Style
- Uses standard HTML5 semantic structure
- CSS follows BEM-like naming where applicable
- JavaScript uses modern DOM APIs and event listeners

## Integration Points

### Future Enhancements
- Stripe payment integration in booking flow
- Calendar widget implementation (currently placeholder)
- Gallery functionality expansion
- Real crew dispatch system (currently uses dummy data)

### External Dependencies
- No current external JavaScript libraries
- Potential future integrations: Stripe, Google Calendar API, mapping services

## Brand Voice & Marketing

### Brand Identity
- **Core Message**: "Born in Queens, Built for Every Borough"
- **Mascot**: Raccoon logo ("Raccoon-Stamped, Borough-Approved")
- **Tone**: Authentic NYC attitude - direct, no-nonsense, trustworthy
- **Key Differentiators**: Same-day service, transparent pricing, owner-operated (not subcontractors)

### Voiceover Scripts (8-Second Marketing Pumps)
1. **"Queens-Born, Borough-Built"**: "TrashTitansNYC. Born in Flushing. Built for every borough. We don't flinch—we finish."
2. **"No Excuses, Just Results"**: "Same-day junk removal. No subcontractors. No drama. Just cleanouts that actually get done."
3. **"The Guy in the Photo? He Shows Up."**: "That's not a model. That's the man who hauls your junk, sweeps your sidewalk, and earns your trust."
4. **"We Don't Just Remove Junk"**: "We clear space. We restore peace. We make landlords, moms, and contractors breathe easy."
5. **"Five Boroughs. One Standard."**: "Brooklyn basements, Bronx attics, Manhattan offices—we clean it all. Fast. Fair. Flawless."
6. **"Call. Book. Done."**: "347-321-4392. TrashTitansNYC.com. One call. One quote. One crew that actually shows up."
7. **"Built for NYC Hustle"**: "We move like the city does—fast, gritty, and always on time. TrashTitansNYC. Built different."
8. **"Raccoon-Stamped, Borough-Approved"**: "That raccoon logo? It means you're getting the real deal. No flakes. No mess. Just Titans."

### Content Guidelines
- **Always emphasize authenticity**: Real photos, real crews, owner-operated
- **Highlight borough coverage**: All 5 boroughs, local crews in each area
- **Key selling points**: Same-day service, transparent pricing, no lifting required
- **Contact prominence**: Phone number (347-321-4392) should be highly visible
- **Trust indicators**: Real job photos, consistent branding, professional presentation
