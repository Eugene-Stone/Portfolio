# Portfolio

A modern portfolio website built with **React**, **Next.js 16**, and **Payload CMS 3.0**. This template includes a fully dynamic content structure, dark/light mode toggle, contact form with email validation, SEO optimization, and multi-language support using i18n.

## Features
- 📱 Fully responsive design for all devices (mobile, tablet, desktop)
- 🌓 Dark/light mode toggle with system preference detection
- 🎨 Interactive portfolio sections with smooth animations and transitions
- ✉️ Contact form with email validation and spam protection
- 🔍 SEO optimization with structured data (JSON-LD) and Open Graph tags
- 🌐 Built-in multi-language translation support via i18n
- 📦 Dynamic content management with Payload CMS admin panel
- 🎯 Next.js 16 App Router with server components
- ♿ Accessibility-friendly (ARIA labels, semantic HTML)

## Technologies
### Core
- **React** (19.2.6) - UI library
- **Next.js** (16.3.3) - Framework and routing
- **Payload CMS** (3.91.0) - Headless CMS for content management

### Styling & UX
- **Tailwind CSS** - Utility-first CSS framework
- **TypeScript** - Type-safe development

### Payload CMS Integrations
- **@payloadcms/db-postgres** - PostgreSQL database adapter
- **@payloadcms/next** - Next.js adapter
- **@payloadcms/plugin-seo** - SEO plugin for meta tags and sitemaps
- **@payloadcms/richtext-lexical** - Rich text editor (Lexical)
- **@payloadcms/ui** - Admin UI components
- **@focus-reactive/payload-plugin-translator** - Translation plugin

### Additional Dependencies
- **Tiptap** (v3.32.0) - Collaborative rich-text editor stack
- **Sanitize HTML** - Content sanitization
- **Sharp** - Image processing library

### Dev & Testing
- **Playwright** - End-to-end testing
- **Vitest** - Unit testing framework
- **ESLint + Next ESLint config** - Code linting
- **Prettier** - Code formatting

## Project Structure
```
src/
├── app/(frontend)/          # Frontend routes with locale support
│   ├── (home)/              # Main home page with dynamic sections
│   └── [locale]/            # Internationalized routing
├── app_payload/             # Payload CMS admin interface
├── components/
│   ├── Sections/            # Dynamic content sections
│   │   ├── Hero/           # Hero section
│   │   ├── About/          # About me section
│   │   ├── Services/       # Services offering
│   │   ├── Cases/          # Portfolio cases
│   │   ├── Stack/          # Tech stack display
│   │   ├── Marquee/        # Moving text animation
│   │   ├── Cta/            # Call-to-action section
│   │   └── Contacts/       # Contact form and info
│   └── _layout/             # Layout components (Header, Footer)
├── i18n/                    # Internationalization config
└── types/                   # TypeScript type definitions
```

## Sections Available
The portfolio supports multiple dynamic sections:
1. **Hero** - Main introduction with personal branding
2. **About** - Personal bio and background
3. **Services** - List of professional services offered
4. **Cases** - Portfolio projects showcase
5. **Stack** - Technologies and tools expertise
6. **Marquee** - Animated scrolling text
7. **Cta** - Call-to-action banner
8. **Contacts** - Contact information and form

## Getting Started

### Prerequisites
- Node.js 22.x or higher
- pnpm package manager (v9, v10, or v11 recommended)
- PostgreSQL database (for production use)

### Local Development
```bash
# Clone the repository
git clone <repository-url>
cd Portfolio

# Install dependencies
pnpm install

# Start development server
pnpm run dev
```

### Docker Development
If you have Docker Compose set up:
```bash
# Start Docker containers
pnpm run docker:dev

# Stop Docker containers
pnpm run docker:down

# View Docker logs
pnpm run docker:logs
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm run dev` | Start development server on `localhost:3000` |
| `pnpm run build` | Build production version with Next.js |
| `pnpm run start` | Start production server |
| `pnpm run test` | Run all tests (unit + e2e) |
| `pnpm run lint` | Run ESLint linter |
| `pnpm run generate:importmap` | Generate Payload import map |
| `pnpm run generate:types` | Generate TypeScript types from Payload schema |
| `docker:install` | Install dependencies in Docker container |

## Environment Variables
Configure these before running:

```env
# Required for Next.js
NEXT_PUBLIC_BASE_PATH=/
NEXT_PUBLIC_SITE_URL=https://yourdomain.com

# PostgreSQL (optional - uses SQLite if not set)
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=payload
DATABASE_USER=payload
DATABASE_PASSWORD=password

# Payload configuration
PAYLOAD_GRAPHQL_ENDPOINT=http://localhost:3000/graphql
```

## Configuration

### Payload CMS Setup
1. Run `pnpm run generate:importmap` to create the import map
2. Set up your database connection in `.env`
3. Generate types: `pnpm run generate:types`

### Translation Setup
The project uses i18n with locale-based routing. Configure supported languages in:
- `src/i18n/config.ts` - Language configuration
- Payload plugins handle translation fields automatically

## Contributing
Contributions are welcome! Here's how you can help:

1. **Fork the repository** and clone it locally
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Make your changes** following the existing code style
4. **Run tests** to ensure nothing is broken: `pnpm run test`
5. **Submit a pull request**

### Code Style Guidelines
- Use TypeScript for type safety
- Follow existing component structure patterns
- Keep components small and focused
- Add comments for complex logic
- Run `pnpm run lint` before committing

## License
MIT License - feel free to use this template for your own projects!

---

**Need help?** Check the [Payload CMS docs](https://payloadcms.com/docs) or open an issue in the repository.
