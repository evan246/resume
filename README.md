# Anetoh Chidiogo Evangeline - Frontend Developer Portfolio

A modern, responsive portfolio website built with Angular 20 and TailwindCSS, featuring a clean black, white, and orange color scheme.

## Features

- **Responsive Design**: Fully responsive layout that works seamlessly on mobile, tablet, and desktop devices
- **Modern Tech Stack**: Built with Angular 20 and TailwindCSS v3
- **Clean UI**: Professional black, white, and orange color palette with smooth animations
- **Sections**:
  - Hero Section with call-to-action buttons
  - About Me section with background story
  - Skills showcase with tech stack
  - Projects portfolio with live links
  - Contact information with social links
  - Professional footer

## Project Structure

```
src/
├── app/
│   ├── navbar/        # Navigation component
│   ├── hero/          # Hero section with introduction
│   ├── about/         # About me section
│   ├── skills/        # Skills and tech stack
│   ├── projects/      # Project showcase
│   ├── contact/       # Contact information
│   └── footer/        # Footer component
├── assets/            # Images and static files
├── global_styles.css  # Global styles and Tailwind imports
├── index.html         # HTML entry point
└── main.ts            # Application bootstrap
```

## Technologies Used

- Angular 20
- TypeScript
- TailwindCSS 3
- HTML5 & CSS3

## Development

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

```bash
npm install
```

### Development Server

```bash
npm start
```

Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

### Build

```bash
npm run build
```

Build artifacts will be stored in the `dist/` directory.

## Customization

### Update Projects

Edit `src/app/projects/projects.component.ts` to update the projects array with your own work.

### Update Personal Information

Update the following files to customize your information:
- `src/app/hero/hero.component.ts` - Name and introduction
- `src/app/about/about.component.ts` - Background and experience
- `src/app/contact/contact.component.ts` - Contact details

### Change Colors

Edit `tailwind.config.js` to modify the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#000000',   // Black
      secondary: '#ffffff', // White
      accent: '#ff6b35',    // Orange
    },
  },
}
```

## Contact

- **Email**: anetohevangeline47@gmail.com
- **LinkedIn**: [Anetoh Chidiogo](https://www.linkedin.com/in/anetoh-chidiogo-5912aa214)
- **GitHub**: [@evan246](https://github.com/evan246)

## License

© 2025 Anetoh Chidiogo Evangeline. All rights reserved.
