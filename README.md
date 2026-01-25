# sf-boilerplates

Boilerplate templates for building useful applications for the City of San Francisco using [pgpm](https://www.npmjs.com/package/@pgpmjs/cli), the PostgreSQL Package Manager. These templates are designed to help developers quickly scaffold database-driven applications that serve the needs of San Francisco residents, city departments, and civic organizations.

## About

This repository provides project templates optimized for civic technology applications, including:

- Public services and citizen engagement platforms
- City department internal tools and dashboards
- Open data initiatives and transparency applications
- Community resource management systems
- Permit and licensing systems
- Public safety and emergency response tools

## Usage

```bash
# Create a new workspace for your SF application
pgpm init workspace

# Create a new module (inside a workspace)
pgpm init
```

The templates are fetched from this repository and cached locally under `~/.pgpm/cache/repos`. Use `pgpm cache clean` to clear the cache if you need a fresh pull.

## Structure

```
default/
├── module/      # Single package/module template
└── workspace/   # Monorepo workspace template
```

## Placeholders

Templates use the `____placeholder____` pattern (4 underscores on each side) for variable substitution. These are replaced by [genomic](https://www.npmjs.com/package/genomic) during project generation.

## Scripts

### Find Placeholders

Scan templates for placeholder variables:

```bash
# Install dependencies
pnpm install

# Search entire repo
pnpm run find-placeholders

# Search specific directory
pnpm run find-placeholders -- ./default/module
```

This outputs all placeholders found, grouped by directory, with file locations and context.

## Contributing

We welcome contributions from developers interested in civic technology and improving services for San Francisco. Please ensure your contributions align with the city's goals of transparency, accessibility, and public benefit.
