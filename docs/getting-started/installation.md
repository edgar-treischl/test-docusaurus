---
sidebar_position: 1
---

# Installation

This guide will walk you through installing Aurora Platform and setting up your development environment.

## Prerequisites

Before you begin, make sure you have the following installed:

- **Node.js** 18.0 or higher
- **npm** or **yarn** package manager
- **Git** for version control

## Installation Steps

### 1. Install the CLI

Install the Aurora CLI globally using npm:

```bash
npm install -g @aurora/cli
```

Or using yarn:

```bash
yarn global add @aurora/cli
```

### 2. Verify Installation

Check that the CLI is installed correctly:

```bash
aurora --version
```

You should see the current version number displayed.

### 3. Authenticate

Log in to your Aurora Platform account:

```bash
aurora login
```

This will open a browser window where you can authenticate with your credentials.

### 4. Create Your First Project

Create a new project using the CLI:

```bash
aurora init my-first-project
cd my-first-project
```

The CLI will prompt you to select a project template:

- **Automation Studio**: Start with workflow automation
- **Customer Portal**: Build a self-service portal
- **Full Stack**: Include both automation and portal features

### 5. Install Dependencies

Install project dependencies:

```bash
npm install
```

### 6. Start Development Server

Start the local development server:

```bash
npm run dev
```

Your project will be available at `http://localhost:3000`.

## Next Steps

Now that you have Aurora Platform installed:

1. Explore the [Overview](/docs/getting-started/overview) to understand the platform architecture
2. Follow our [Writing Content](/docs/guides/writing-content) guide to add documentation
3. Check the [Project Structure](/docs/reference/project-structure) reference for file organization

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, you can specify a different port:

```bash
npm run dev -- --port 3001
```

### Permission Errors

If you encounter permission errors during global installation, you may need to use `sudo`:

```bash
sudo npm install -g @aurora/cli
```

Or configure npm to use a different directory for global installations.

### Authentication Issues

If you have trouble logging in, make sure:

- You have a valid Aurora Platform account
- Your network allows connections to `auth.aurora-platform.com`
- You're using the latest version of the CLI

For additional help, visit our [GitHub Issues](https://github.com/your-org/test-docusaurus/issues) page.
