<p align="center" width="100%">
  <img height="250" src="https://github.com/city-of-san-francisco/.github/blob/main/assets/logo.svg" />
</p>

<p align="center" width="100%">
   <a href="https://github.com/city-of-san-francisco/city-of-san-francisco/blob/main/LICENSE"><img height="20" src="https://img.shields.io/badge/license-MIT-blue.svg"/></a>
</p>

# sf-boilerplates

Boilerplate templates for building useful applications for the City of San Francisco using [pgpm](https://www.npmjs.com/package/@pgpmjs/cli), the PostgreSQL Package Manager. These templates are designed to help developers quickly scaffold database-driven applications that serve the needs of San Francisco residents, city departments, and civic organizations.

## About

This repository provides project templates optimized for civic technology applications, including public services and citizen engagement platforms, city department internal tools and dashboards, open data initiatives and transparency applications, community resource management systems, permit and licensing systems, and public safety and emergency response tools.

## Prerequisites

Before using these boilerplates, install pgpm globally:

```bash
npm install -g pgpm
```

You'll also need Docker for local PostgreSQL development:

```bash
# Start local PostgreSQL
pgpm docker start

# Export environment variables
eval "$(pgpm env)"
```

## Quick Start

Since this is a custom boilerplates repository (not the default pgpm-boilerplates), you must use the `--repo` option to point pgpm to this repository.

### Create a New Workspace

```bash
pgpm init workspace --repo city-of-san-francisco/sf-boilerplates
```

This creates a new workspace directory with all the scaffolding needed for a City of San Francisco civic technology project.

### Create a New Module

Once inside a workspace, create a new database module:

```bash
cd my-workspace
pgpm init --repo city-of-san-francisco/sf-boilerplates
```

Or explicitly specify the module template:

```bash
pgpm init module --repo city-of-san-francisco/sf-boilerplates
```

## Usage Examples

### Basic Usage with --repo

The `--repo` option tells pgpm to fetch templates from this repository instead of the default pgpm-boilerplates:

```bash
# Create a workspace
pgpm init workspace --repo city-of-san-francisco/sf-boilerplates

# Create a module (inside a workspace)
pgpm init --repo city-of-san-francisco/sf-boilerplates

# Explicitly create a module
pgpm init module --repo city-of-san-francisco/sf-boilerplates
```

### Using --boilerplate to Select Templates

The `--boilerplate` flag provides an interactive prompt to select from all available boilerplates in this repository:

```bash
# Interactive selection of available boilerplates
pgpm init --boilerplate --repo city-of-san-francisco/sf-boilerplates
```

You can also combine `--boilerplate` with a specific template name:

```bash
# Use workspace boilerplate
pgpm init workspace --boilerplate --repo city-of-san-francisco/sf-boilerplates

# Use module boilerplate
pgpm init module --boilerplate --repo city-of-san-francisco/sf-boilerplates
```

### Using --dir for Template Variants

If this repository contains multiple template variants (e.g., `default`, `pnpm`, `supabase`), use the `--dir` option to select a specific variant directory:

```bash
# Use templates from the 'pnpm' variant directory
pgpm init workspace --repo city-of-san-francisco/sf-boilerplates --dir pnpm

# Use templates from the 'default' variant directory (explicit)
pgpm init workspace --repo city-of-san-francisco/sf-boilerplates --dir default
```

### Using a Specific Branch

Use `--from-branch` to scaffold from a specific branch or tag:

```bash
# Use templates from a feature branch
pgpm init workspace --repo city-of-san-francisco/sf-boilerplates --from-branch develop

# Use templates from a specific release tag
pgpm init workspace --repo city-of-san-francisco/sf-boilerplates --from-branch v1.0.0
```

### Complete Example Workflow

```bash
# 1. Start PostgreSQL
pgpm docker start
eval "$(pgpm env)"

# 2. Create a new workspace for your SF civic app
pgpm init workspace --repo city-of-san-francisco/sf-boilerplates
cd my-sf-app

# 3. Create your first database module
pgpm init --repo city-of-san-francisco/sf-boilerplates
cd packages/my-module

# 4. Add a database change
pgpm add create_citizens_table

# 5. Deploy to a local database
pgpm deploy --createdb --database sf_civic_dev

# 6. Run tests
pnpm test
```

## Repository Structure

```
sf-boilerplates/
├── .boilerplates.json    # Root config pointing to default template directory
├── default/              # Default template variant
│   ├── module/           # Module template with .boilerplate.json
│   │   ├── .boilerplate.json
│   │   ├── package.json
│   │   ├── __tests__/
│   │   └── ...
│   └── workspace/        # Workspace template with .boilerplate.json
│       ├── .boilerplate.json
│       ├── package.json
│       ├── pgpm.json
│       └── ...
└── pnpm/                 # Alternative pnpm-based variant (if available)
    ├── module/
    └── workspace/
```

## Creating New Boilerplates

To add new boilerplate templates to this repository:

### 1. Create a Template Directory

Create a new directory under the appropriate variant folder (e.g., `default/my-template/`):

```bash
mkdir -p default/my-new-template
```

### 2. Add a .boilerplate.json Configuration

Every boilerplate directory must contain a `.boilerplate.json` file that defines its type and prompts:

```json
{
  "type": "module",
  "requiresWorkspace": "pgpm",
  "questions": [
    {
      "name": "____moduleName____",
      "message": "Enter the module name",
      "required": true
    },
    {
      "name": "____moduleDesc____",
      "message": "Enter the module description",
      "required": true
    },
    {
      "name": "____fullName____",
      "message": "Enter author full name",
      "defaultFrom": "git.user.name",
      "required": true
    },
    {
      "name": "____email____",
      "message": "Enter author email",
      "defaultFrom": "git.user.email",
      "required": true
    }
  ]
}
```

### 3. Use Placeholder Variables

Use the `____placeholder____` pattern (4 underscores on each side) in your template files. These will be replaced with user-provided values during scaffolding:

```json
{
  "name": "____moduleName____",
  "version": "0.0.1",
  "author": "____fullName____ <____email____>",
  "description": "____moduleDesc____"
}
```

### 4. Available Question Options

Questions in `.boilerplate.json` support these properties:

| Property | Description |
|----------|-------------|
| `name` | Variable name (use `____name____` format for replacement) |
| `message` | Prompt message shown to user |
| `required` | Whether the field is required |
| `type` | Input type: `text`, `list`, `checkbox`, `confirm`, `autocomplete` |
| `options` | Array of options for `list` or `checkbox` types |
| `optionsFrom` | Dynamic options source (e.g., `licenses`) |
| `default` | Default value |
| `defaultFrom` | Dynamic default source (e.g., `git.user.name`, `npm.whoami`) |
| `setFrom` | Inherit value from workspace config |

### 5. Template Types

Set the `type` field in `.boilerplate.json`:

- `"type": "workspace"` - For workspace templates (creates a new project directory)
- `"type": "module"` - For module templates (creates a module inside a workspace)

### 6. Workspace Requirements

For module templates, specify workspace requirements:

```json
{
  "type": "module",
  "requiresWorkspace": "pgpm"
}
```

Options: `"pgpm"`, `"pnpm"`, `"lerna"`, `"npm"`, or `false` (no workspace required)

### 7. Update .boilerplates.json (if needed)

If you create a new variant directory at the root level, update `.boilerplates.json` to point to it:

```json
{
  "dir": "default"
}
```

Or create a new variant and let users select it with `--dir`:

```bash
pgpm init workspace --repo city-of-san-francisco/sf-boilerplates --dir my-variant
```

## Caching

Templates are cached locally under `~/.pgpm/cache/repos` with a one-week TTL. To force a fresh pull:

```bash
pgpm cache clean
```

## Contributing

We welcome contributions from developers interested in civic technology and improving services for San Francisco. Please ensure your contributions align with the city's goals of transparency, accessibility, and public benefit.

When contributing new boilerplates, please include appropriate documentation and ensure templates follow the placeholder conventions described above.
