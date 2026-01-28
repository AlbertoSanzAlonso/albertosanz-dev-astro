# albertosanzdev Portfolio

Professional portfolio website for albertosanzdev - Full-Stack Developer

## Features

- 🎨 **5 IDE-Inspired Themes**: VS Code Dark+, Monokai, Dracula, GitHub Dark, Nord
- 🌍 **Internationalization**: English and Spanish support
- 📱 **Responsive Design**: Mobile-first, works on all devices
- ⚡ **Modern Stack**: React, TypeScript, Tailwind CSS, Vite
- 🎭 **Smooth Animations**: Subtle animations and transitions
- 📧 **Contact Form**: EmailJS integration for contact functionality
- 🎯 **SEO Optimized**: Meta tags and semantic HTML
- 🚀 **Live Demo**: [https://albertosanzdev-seven.vercel.app/](https://albertosanzdev-seven.vercel.app/)

## Tech Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Internationalization**: react-i18next
- **Email**: EmailJS
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure EmailJS (for contact form):
   - Sign up at [EmailJS](https://www.emailjs.com/)
   - Create a service and template
   - Update credentials in `src/pages/Contact.tsx`:
     - `serviceId`
     - `templateId`
     - `publicKey`

3. Run development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

5. Preview production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ThemeSelector.tsx
│   └── AnimatedBackground.tsx
├── pages/              # Page components
│   ├── Home.tsx
│   ├── About.tsx
│   ├── Projects.tsx
│   └── Contact.tsx
├── contexts/           # React contexts
│   └── ThemeContext.tsx
├── config/             # Configuration files
│   ├── themes.ts
│   └── projects.ts
├── locales/            # Translation files
│   ├── en.json
│   └── es.json
├── App.tsx             # Main app component
├── main.tsx            # Entry point
├── i18n.ts             # i18n configuration
└── index.css           # Global styles
```

## Customization

### Adding Projects

Edit `src/config/projects.ts` to add or modify projects:

```typescript
{
  id: 4,
  title: 'Your Project',
  titleEs: 'Tu Proyecto',
  description: 'Project description',
  descriptionEs: 'Descripción del proyecto',
  technologies: ['React', 'Node.js'],
  image: '/projects/image.jpg',
  demoUrl: 'https://demo.com',
  githubUrl: 'https://github.com/username/repo',
}
```

### Changing Themes

Themes are defined in `src/config/themes.ts`. You can modify existing themes or add new ones.

### Updating Translations

Edit `src/locales/en.json` and `src/locales/es.json` to update translations.

### Social Links

Update social media links in:
- `src/components/Footer.tsx`
- `src/pages/Contact.tsx`

## EmailJS Setup

1. Create an account at [emailjs.com](https://www.emailjs.com/)
2. Create an email service (Gmail, Outlook, etc.)
3. Create an email template with these variables:
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{message}}`
   - `{{to_email}}`
4. Get your credentials:
   - Service ID
   - Template ID
   - Public Key
5. Update `src/pages/Contact.tsx` with your credentials

## License

© 2024 albertosanzdev. All rights reserved.

## Contact

- Email: albertosanzdev@gmail.com
- GitHub: [@albertosanzdev](https://github.com/albertosanzdev)
- LinkedIn: [albertosanzdev](https://linkedin.com/in/albertosanzdev)
