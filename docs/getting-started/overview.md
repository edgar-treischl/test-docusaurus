---
sidebar_position: 2
---

# Platform Overview

Learn about Aurora Platform's architecture, core concepts, and how different components work together.

## Architecture

Aurora Platform is built on a modular architecture that allows you to use only the components you need:

```
┌─────────────────────────────────────────┐
│         Aurora Platform                 │
├─────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────────┐  │
│  │ Automation  │  │    Customer     │  │
│  │   Studio    │  │     Portal      │  │
│  └──────┬──────┘  └────────┬────────┘  │
│         │                  │            │
│  ┌──────┴──────────────────┴────────┐  │
│  │      Shared Services Layer       │  │
│  │  • Auth  • Storage  • Compute    │  │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

## Core Components

### Automation Studio

Visual workflow builder for orchestrating processes across your stack:

- **Triggers**: Events that start workflows (webhooks, schedules, manual)
- **Actions**: Steps that perform operations (API calls, data transforms, notifications)
- **Conditions**: Logic that controls workflow execution paths
- **Integrations**: Pre-built connectors to external services

### Customer Portal

Self-service platform for your end users:

- **Knowledge Base**: Searchable documentation and guides
- **Dashboards**: Usage metrics and analytics
- **Ticketing**: Integrated support request system
- **Account Management**: Profile, billing, and settings

### Shared Services

Infrastructure that powers both components:

- **Authentication**: OAuth2, SSO, API keys
- **Storage**: Object storage, databases, caching
- **Compute**: Serverless functions, containers
- **Monitoring**: Logs, metrics, alerts

## Content System

Aurora Platform uses a file-based content system that makes it easy to add documentation:

### How It Works

1. Add Markdown or MDX files to the `docs/` directory
2. Organize content using nested folders
3. Navigation is automatically generated from the file structure
4. Pages inherit titles and descriptions from frontmatter

### Example Structure

```
docs/
├── intro.md
├── getting-started/
│   ├── installation.md
│   └── overview.md
├── guides/
│   └── writing-content.md
└── reference/
    └── project-structure.md
```

Each folder becomes a section in the sidebar, and files appear as pages within that section.

## Running the Site

### Development Mode

Run the site locally with hot reloading:

```bash
npm start
```

Changes to content files are reflected immediately in your browser.

### Production Build

Build the static site for deployment:

```bash
npm run build
```

This generates optimized HTML, CSS, and JavaScript in the `build/` directory.

### Serve Production Build

Test the production build locally:

```bash
npm run serve
```

This serves the static files from `build/` to verify everything works before deployment.

## Deployment Options

Aurora Platform sites can be deployed to any static hosting service:

- **GitHub Pages**: Automated deployment from your repository
- **Netlify**: Continuous deployment with preview environments
- **Vercel**: Zero-config deployment with edge network
- **AWS S3 + CloudFront**: Scalable hosting on AWS infrastructure

## Navigation Generation

The sidebar navigation is automatically generated from your file structure:

- Files are sorted by `sidebar_position` (if specified in frontmatter)
- Files without `sidebar_position` appear in alphabetical order
- Folders become collapsible sections
- The first file in a folder can serve as the section index

## Next Steps

- Learn about [Writing Content](/docs/guides/writing-content)
- Explore the [Project Structure](/docs/reference/project-structure) reference
- Check out [Automation Studio](/examples/automation-studio) and [Customer Portal](/examples/customer-portal) examples
