# Aurora Platform Documentation

A modern Docusaurus documentation website that combines a marketing-style landing page, example product pages, and comprehensive documentation.

## Features

- **Custom Landing Page**: Hero section with CTAs and feature cards
- **Documentation Section**: Automatically generated from Markdown/MDX files
- **Example Pages**: Standalone product/feature showcase pages
- **Shared Navigation**: Consistent navbar across all pages
- **Responsive Design**: Works seamlessly on desktop and mobile

## Prerequisites

- **Node.js 18.x or 20.x** (LTS versions recommended)
  - ⚠️ **Not compatible with Node v25+** due to webpack version conflicts
  - Use `n` or `nvm` to manage Node versions
- **Yarn** (recommended) or npm

## Quick Start

### Using Make (recommended)

```bash
# Install dependencies
make install

# Start development server
make dev

# Build for production
make build

# Serve production build
make serve
```

### Using Yarn

```bash
# Install dependencies
yarn install

# Start development server
yarn start

# Build for production
yarn build

# Serve production build
yarn serve
```

## Getting Started

### Installation

1. **Clone the repository** (if not already)

2. **Install dependencies:**
   ```bash
   make install
   # or: yarn install
   ```

3. **Start the development server:**
   ```bash
   make dev
   # or: yarn start
   ```

   The site will be available at `http://localhost:3000`.

### Build

Generate static content for production:

```bash
make build
# or: yarn build
```

This creates optimized static files in the `build/` directory.

### Serve Production Build

Test the production build locally:

```bash
make serve
# or: yarn serve
```

## Makefile Commands

Run `make` or `make help` to see all available commands:

- **`make install`** - Install dependencies with yarn
- **`make dev`** / **`make start`** - Start development server
- **`make build`** - Build for production
- **`make serve`** - Serve production build locally
- **`make clear`** - Clear Docusaurus cache
- **`make clean`** - Remove node_modules and build artifacts
- **`make audit`** - Run yarn security audit
- **`make reinstall`** - Clean and reinstall dependencies

## Project Structure

```
test-docusaurus/
├── docs/                    # Documentation content (Markdown/MDX)
│   ├── intro.md            # Introduction page
│   ├── getting-started/    # Getting started guides
│   ├── guides/             # How-to guides
│   └── reference/          # Reference documentation
├── src/
│   ├── components/         # Reusable React components
│   ├── css/
│   │   └── custom.css      # Global custom styles
│   └── pages/              # Custom standalone pages
│       ├── index.js        # Homepage
│       └── examples/       # Example product pages
├── static/
│   └── img/                # Static images and assets
├── docusaurus.config.js    # Docusaurus configuration
├── sidebars.js             # Sidebar configuration
└── package.json            # Dependencies and scripts
```

## Adding Content

### New Documentation Page

1. Create a new `.md` file in the `docs/` directory
2. Add frontmatter (optional):
   ```markdown
   ---
   sidebar_position: 1
   title: "Page Title"
   ---
   ```
3. Write your content using Markdown
4. The page automatically appears in the sidebar

### New Example Page

1. Create a new `.js` file in `src/pages/examples/`
2. Export a React component using the Layout
3. Add a link in `docusaurus.config.js` navbar
4. The page is available at `/examples/your-page`

## Documentation Structure

The documentation is organized into three main sections:

- **Getting Started**: Installation, setup, and overview
- **Guides**: Step-by-step tutorials and how-to articles
- **Reference**: Technical specifications and detailed information

## Configuration

### Site Metadata

Edit `docusaurus.config.js` to customize:

- Site title and tagline
- URL and base path
- GitHub repository link
- Navbar and footer links

### Styling

Customize the look and feel by editing:

- `src/css/custom.css`: Global styles and CSS variables
- Component-specific CSS modules (`.module.css` files)

### Navigation

The sidebar is automatically generated from the file structure in `docs/`. You can control the order using the `sidebar_position` field in frontmatter.

To customize the sidebar manually, edit `sidebars.js`.

## Available Scripts

- `yarn start` or `make dev` - Start development server with hot reloading
- `yarn build` or `make build` - Build the static site for production
- `yarn serve` or `make serve` - Serve the production build locally
- `yarn clear` or `make clear` - Clear Docusaurus cache

**Tip:** Use the Makefile for simpler commands: `make dev`, `make build`, etc.

## Deployment

This site can be deployed to any static hosting service:

### GitHub Pages (Automated)

The repository includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that automatically deploys to GitHub Pages on every push to the `main` branch.

**Setup:**

1. **Enable GitHub Pages:**
   - Go to your repository Settings → Pages
   - Under "Build and deployment", select **Source: GitHub Actions**

2. **Update configuration:**
   - Edit `docusaurus.config.js` and update these values:
     ```javascript
     url: 'https://<your-username>.github.io',
     baseUrl: '/<your-repo-name>/',
     organizationName: '<your-username>',
     projectName: '<your-repo-name>',
     ```

3. **Push to main:**
   ```bash
   git push origin main
   ```

4. **View your site:**
   - The workflow will automatically build and deploy
   - Your site will be available at: `https://<username>.github.io/<repository-name>/`
   - Check the Actions tab to monitor deployment progress

**Workflow Features:**
- ✅ Uses Node.js 20 LTS for compatibility
- ✅ Caches yarn dependencies for faster builds
- ✅ Runs on every push to `main`
- ✅ Can be triggered manually from the Actions tab
- ✅ Uses official GitHub Pages deployment actions

### Other Hosting Options

- **Netlify**: Connect your repository for continuous deployment
- **Vercel**: Zero-config deployment with automatic previews
- **AWS S3 + CloudFront**: Scalable hosting on AWS

See the [Docusaurus deployment documentation](https://docusaurus.io/docs/deployment) for detailed guides.

## Key Pages

- **Homepage**: `/` - Custom landing page with hero section
- **Documentation**: `/docs/intro` - Documentation introduction
- **Automation Studio**: `/examples/automation-studio` - Example product page
- **Customer Portal**: `/examples/customer-portal` - Example product page

## Technology Stack

- **Docusaurus 3**: Static site generator
- **React 19**: UI framework
- **MDX**: Markdown with React components
- **Prism**: Syntax highlighting

## Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT

## Learn More

- [Docusaurus Documentation](https://docusaurus.io/)
- [Markdown Guide](https://www.markdownguide.org/)
- [MDX Documentation](https://mdxjs.com/)
