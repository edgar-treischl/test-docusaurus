# Prompt: Build a Docusaurus documentation website similar to this repo

Use this prompt as-is in a **new empty repository**. The goal is to create a polished **Docusaurus** documentation website that combines a marketing-style landing page, example product pages, and documentation content that is automatically included in the site from a content directory.

---

## Full prompt for the AI

Create a new **Docusaurus** website repository that behaves like a modern product documentation site with these characteristics:

### Primary goal

Build a documentation website with:

1. A **landing page** at `/` with a hero section, supporting copy, and calls to action.
2. A **documentation section** whose content is automatically included from Markdown/MDX files stored in the repo.
3. One or more **example product pages** outside the docs section to show how marketing or product-specific pages can live alongside the docs.
4. A **shared navbar** that links to the landing page, the documentation section, example pages, and the GitHub repository.
5. A site structure that is easy to extend by dropping new content files into the docs content folder.

### What the website should feel like

The site should feel like a hybrid between:

- a product marketing homepage,
- a documentation portal,
- and a small set of example product/feature pages.

It should not look like a docs-only starter template. The homepage should feel intentional and branded, with a strong hero section and clear navigation into the docs.

### Required behavior

Implement the following:

#### 1. Landing page

Create a custom homepage at `/` with:

- a prominent **hero section**
- a short eyebrow or kicker
- a large headline
- supporting paragraph text
- at least two CTA buttons, such as:
  - “Browse documentation”
  - “Explore example pages”
- a visual panel, illustration, screenshot, or placeholder image area
- a short row or grid of feature/value cards below the hero

The homepage should explain that the site combines product storytelling, examples, and documentation in one place.

#### 2. Documentation content that is automatically included

Use Docusaurus docs in a way that new files placed in the docs content directory are automatically available in the website navigation and routing.

Requirements:

- Store docs in a dedicated content folder such as `docs/`
- Support nested folders
- Use Markdown or MDX
- Generate sidebars from the folder/file structure automatically where practical
- Ensure pages get titles, descriptions, and table-of-contents behavior from normal Docusaurus docs conventions
- Include several example docs pages so the repo feels complete on first run

Create example docs content such as:

- `docs/intro.md` or `docs/index.md`
- `docs/getting-started/installation.md`
- `docs/getting-started/overview.md`
- `docs/guides/writing-content.md`
- `docs/reference/project-structure.md`

The docs should explain:

- how the content system works
- where to add new docs
- how navigation is generated
- how to run the site locally
- how to build the static site

#### 3. Example non-doc pages

Create at least two non-doc pages such as:

- `/examples/automation-studio`
- `/examples/customer-portal`

These pages should:

- use the same global branding and navbar as the rest of the site
- look like lightweight marketing/product pages
- include headings, supporting copy, and a CTA back into the docs section

#### 4. Navbar and navigation

Create a top navbar that includes:

- a brand/logo area
- a link to the homepage
- a link to the documentation section
- an “Examples” dropdown or grouped nav item with links to the example pages
- a GitHub link/icon

The navbar should appear across the site and provide a consistent way to move between homepage, docs, and example pages.

#### 5. Styling and UX

Use Docusaurus theming/custom CSS to make the site feel more polished than the default starter.

Include:

- a custom homepage layout
- styled CTA buttons
- cards or sections beneath the hero
- consistent spacing and typography
- responsive behavior for desktop and mobile

Keep the implementation maintainable. Prefer simple, readable customization over excessive complexity.

### Technical requirements

Build this as a complete Docusaurus repo with:

- standard Docusaurus project structure
- runnable scripts in `package.json`
- working development mode
- working production build
- static output suitable for deployment

Use these conventions:

- Prefer **JavaScript** unless there is a strong reason to use TypeScript
- Use **MDX** support where useful
- Keep docs content in `docs/`
- Keep reusable homepage/example page components organized under `src/components/` if needed
- Keep custom page implementations under `src/pages/`
- Keep styling in the normal Docusaurus theme/custom CSS pattern

### Suggested information architecture

Use a structure close to this:

```text
/
  docs/
    intro.md
    getting-started/
      overview.md
      installation.md
    guides/
      writing-content.md
    reference/
      project-structure.md
  src/
    components/
    css/
      custom.css
    pages/
      index.js
      examples/
        automation-studio.js
        customer-portal.js
  static/
    img/
```

### Content expectations

Write realistic sample content instead of placeholders like “lorem ipsum”.

The theme of the site can be a fictional product platform similar to:

- “Aurora Platform”
- a software product with docs, workflows, onboarding, and feature pages

The copy should make it obvious that:

- the homepage is for product/value messaging
- the docs area is for setup, guides, and reference
- the example pages are standalone showcase pages linked from the navbar

### Docusaurus configuration expectations

Configure Docusaurus so that:

- the docs plugin is enabled and functional
- docs routing works out of the box
- the navbar includes links for docs and example pages
- sidebar generation is automatic where appropriate
- the site title, tagline, favicon, and GitHub repo link are configured

If useful, configure the docs with autogenerated sidebars from the filesystem rather than a fully manual sidebar file.

### Build quality expectations

Do not stop at scaffolding only. Deliver a repo that already feels finished.

That means:

- the homepage is styled and useful
- the docs pages exist and are linked correctly
- the example pages exist and are linked correctly
- the navbar works across all pages
- the site builds successfully

### Deliverables

Create all required files for a working Docusaurus site, including:

- `package.json`
- `docusaurus.config.js`
- sidebar configuration if needed
- homepage page/component files
- example page files
- docs content files
- custom CSS
- README with setup and build instructions

### Acceptance criteria

The finished repo should satisfy all of the following:

1. Running the dev server starts a usable Docusaurus site.
2. The homepage at `/` contains a hero section and CTA buttons.
3. The docs section is populated from files in the docs content folder.
4. Adding a new doc file to the docs folder is enough to make it part of the site structure with minimal or no manual wiring.
5. The navbar contains links to docs, examples, and GitHub.
6. At least two example pages exist outside the docs section.
7. The production build succeeds without requiring manual fixes.

### Implementation note

Model the site after a documentation-focused product website, not a generic blog and not a docs-only template. The key idea is:

**“One repo, one website, with a branded landing page, automatically included docs content, and extra example pages linked from the same navbar.”**

Start implementing immediately and create the full repository structure and content.

---

## Short version

If I want a shorter prompt, use this:

> Build a new Docusaurus documentation site with a custom landing page at `/`, a hero section, CTA buttons, feature cards, a docs section that automatically includes Markdown/MDX files from `docs/`, autogenerated or mostly automatic sidebar/navigation behavior, and at least two standalone example pages such as `/examples/automation-studio` and `/examples/customer-portal`. Add a shared navbar with links to Home, Docs, an Examples dropdown, and GitHub. Make it feel like a polished product documentation site rather than a default starter. Include realistic sample content, custom styling, and all files needed for a complete repo that runs locally and builds successfully.
