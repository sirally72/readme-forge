# README Forge

A browser-based tool for creating structured GitHub project documentation without manually assembling every Markdown section.

## Features

- Edit project name and description.
- Add, edit, remove and toggle documentation sections.
- Generate customizable shields.io badge Markdown with optional links.
- Preview the document and copy or download generated Markdown.

## Getting started

Requires a Node.js version compatible with the project's Vite dependency and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Development

```sh
npm test
npm run lint
npm run build
npm run preview
```

Built with React, TypeScript, Vite, Tailwind CSS and wouter. Markdown generation logic lives in `src/utils/readme.ts`; tests are in `src/test/readme.test.ts`.

## Current scope

An AI-assisted portfolio project. Review generated Markdown and links before publishing. This tool generates documentation; it does not certify the accuracy of project claims or automatically publish changes to GitHub.

Part of [Aliabbas Sayyed's portfolio](https://github.com/sirally72).
