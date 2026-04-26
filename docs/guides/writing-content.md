---
sidebar_position: 1
---

# Writing Content

Learn how to create and organize documentation content in Aurora Platform.

## Content Format

Aurora Platform uses **Markdown** and **MDX** for documentation:

- **Markdown (.md)**: Standard markdown for text-heavy content
- **MDX (.mdx)**: Markdown with embedded React components for interactive content

### Basic Markdown Example

```markdown
# Page Title

Regular paragraph text with **bold** and *italic* formatting.

## Section Heading

- Bullet point 1
- Bullet point 2

1. Numbered item 1
2. Numbered item 2

[Link text](https://example.com)
```

### MDX Example

MDX allows you to import and use React components:

```mdx
import MyComponent from '@site/src/components/MyComponent';

# Interactive Content

Regular markdown content here.

<MyComponent name="example" />

More markdown content.
```

## Frontmatter

Add metadata to your pages using YAML frontmatter:

```markdown
---
sidebar_position: 1
sidebar_label: "Custom Label"
title: "Custom Page Title"
description: "Page description for SEO"
---

# Page Content
```

### Common Frontmatter Fields

- `sidebar_position`: Number to control sort order in sidebar
- `sidebar_label`: Override the sidebar link text
- `title`: Override the page title (defaults to first heading)
- `description`: Meta description for SEO

## File Organization

### Creating New Pages

1. Add a new `.md` or `.mdx` file to the `docs/` directory
2. Add frontmatter (optional but recommended)
3. Write your content using Markdown
4. The page automatically appears in the sidebar

### Creating Sections

Create nested folders to organize related pages:

```
docs/
├── intro.md
└── advanced/
    ├── configuration.md
    ├── deployment.md
    └── troubleshooting.md
```

The `advanced/` folder becomes a collapsible section in the sidebar.

### Section Index Pages

Create an index file for a section by naming it the same as the folder:

```
docs/
└── advanced/
    ├── _category_.json
    ├── index.md
    ├── configuration.md
    └── deployment.md
```

Or use `_category_.json` to configure the section:

```json
{
  "label": "Advanced Topics",
  "position": 3,
  "link": {
    "type": "generated-index",
    "description": "Advanced configuration and deployment guides."
  }
}
```

## Code Blocks

Syntax highlighting is automatically applied:

````markdown
```javascript
function hello() {
  console.log('Hello, Aurora!');
}
```

```bash
npm install @aurora/cli
```
````

### Code Block Features

Add a title to your code block:

````markdown
```javascript title="src/hello.js"
export function hello() {
  return 'Hello!';
}
```
````

Highlight specific lines:

````markdown
```javascript {2,4-6}
function example() {
  const important = true; // highlighted
  const normal = false;
  const alsoImportant = true; // highlighted
  const moreImportant = true; // highlighted
  const evenMoreImportant = true; // highlighted
}
```
````

## Links

### Internal Links

Link to other documentation pages:

```markdown
[Installation Guide](/docs/getting-started/installation)
[Overview](/docs/getting-started/overview)
```

### External Links

External links work as expected:

```markdown
[GitHub](https://github.com/your-org/test-docusaurus)
```

## Images

Add images to the `static/img/` directory:

```markdown
![Alt text](/img/screenshot.png)
```

The `/img/` path maps to `static/img/` in your project.

## Admonitions

Use admonitions to highlight important information:

```markdown
:::note
This is a note admonition.
:::

:::tip
This is a tip admonition.
:::

:::info
This is an info admonition.
:::

:::warning
This is a warning admonition.
:::

:::danger
This is a danger admonition.
:::
```

## Next Steps

- Review the [Project Structure](/docs/reference/project-structure) reference
- Explore [Automation Studio](/examples/automation-studio) for real-world examples
- Check the [Docusaurus documentation](https://docusaurus.io/docs) for advanced features
