# AGENTS.md

## Project Overview

This project is a small Task Tracker web application created to demonstrate
spec-driven development and the use of AI agents.

The application allows users to create, complete, delete, and filter tasks.
Tasks are stored locally in the user's browser.

## Agent Instructions

Before creating or modifying any code:

1. Read this AGENTS.md file.
2. Read all specification files in the `/specs` directory.
3. Follow the specifications when implementing or modifying the application.
4. Do not add features that are not described in the specifications.
5. If specifications conflict, follow the authority hierarchy defined below.
6. If a requirement is unclear and cannot be resolved from the specifications,
   ask the user for clarification rather than inventing a requirement.

## Technology Constraints

The application MUST use:

- HTML5
- CSS3
- Vanilla JavaScript
- Browser localStorage for task persistence

The application MUST NOT use:

- React
- Vue
- Angular
- Node.js
- External JavaScript libraries
- External CSS frameworks
- A database
- A backend server

The application must run by opening `index.html` in a browser or by using a
local development server such as VS Code Live Server.

## Project Structure

The expected project structure is:

Assignment-6-Agentic-AI/
├── index.html
├── style.css
├── script.js
├── AGENTS.md
└── specs/
    ├── requirements.md
    ├── design.md
    └── tasks.md

Do not create additional files unless they are necessary to satisfy a
specification.

## Specification Authority

When instructions conflict, use the following authority order:

1. AGENTS.md
2. specs/requirements.md
3. specs/design.md
4. specs/tasks.md
5. Existing implementation

A higher-ranked specification overrides a lower-ranked specification.

For example, if `requirements.md` states that tasks have a maximum length of
100 characters but `tasks.md` states that tasks may contain 200 characters,
the 100-character requirement MUST be followed.

Existing code does not override a written specification. If existing code
conflicts with a specification, modify the code to comply with the
specification.

## Coding Guidelines

### HTML

- Use semantic HTML where appropriate.
- Keep the document structure simple.
- Connect the page to `style.css` and `script.js`.
- Include accessible labels or descriptions for interactive controls.

### CSS

- Keep all styling in `style.css`.
- Use clear and descriptive class names.
- Avoid unnecessary animations or complicated visual effects.
- Follow the appearance requirements defined in `specs/design.md`.

### JavaScript

- Keep application logic in `script.js`.
- Use clear variable and function names.
- Keep functions focused on a single responsibility when practical.
- Do not introduce unnecessary dependencies.
- Store persistent task data using localStorage.

## Scope Control

Only implement features required by the specification files.

Do not independently add features such as:

- User accounts
- Cloud synchronization
- AI-generated tasks
- Multiple task lists
- Due dates
- Notifications
- Backend services

A feature may only be added if the specifications are updated to require it.

## Validation

After making changes, verify that:

1. The application loads without JavaScript errors.
2. Users can add tasks.
3. Users can mark tasks as completed.
4. Users can delete tasks.
5. Tasks remain after refreshing the browser.
6. Task filters behave according to the requirements.
7. The implementation follows all specification files.

## Goal

The goal is not to create the most complex Task Tracker possible.

The goal is to create a small, predictable application whose implementation
is controlled by written specifications, demonstrating how structured
instructions can guide an AI coding agent.