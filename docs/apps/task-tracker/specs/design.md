# Task Tracker Design Specification

## Overview

The Task Tracker should have a simple, modern interface with all major
features available from a single page.

The design should prioritize readability, simplicity, and ease of use.

## Technology

The application MUST use:

- HTML5 for page structure
- CSS3 for styling
- Vanilla JavaScript for application logic
- Browser localStorage for persistent task storage

The application MUST NOT require a backend server, database, JavaScript
framework, or external library.

## Page Layout

The application SHOULD display its main content inside a centered container.

The interface should contain the following sections in this order:

1. Application title
2. Task input area
3. Task counter
4. Filter controls
5. Task list

## Application Title

The top of the application MUST display:

Task Tracker

A short subtitle MAY appear below the title.

## Task Input Area

The input area MUST contain:

- A text input for entering a task
- An "Add Task" button

The input and button SHOULD appear next to each other on larger screens.

On smaller screens, they MAY stack vertically if necessary.

## Task List

Each task SHOULD appear as a separate visual item.

Each task item MUST contain:

- A completion control
- The task text
- A delete button

Completed tasks SHOULD use a visual treatment such as a line through
the task text and reduced emphasis.

## Filter Controls

The application MUST provide the following filter controls:

- All
- Active
- Completed

The currently selected filter SHOULD be visually distinguishable from
the other filters.

## Task Counter

A task counter MUST display the number of active tasks remaining.

Example:

3 tasks remaining

If only one task remains, the application SHOULD display:

1 task remaining

## Color and Appearance

The application SHOULD use a dark theme.

The design SHOULD include:

- A dark page background
- A slightly lighter main application container
- Light-colored text
- A contrasting accent color for important controls
- Clear hover and focus states for buttons

The interface SHOULD remain visually simple and should not contain
unnecessary decorative elements.

## Responsive Design

The application SHOULD remain usable on smaller screens.

The main application container SHOULD resize to fit the available
screen width.

Text and controls MUST remain readable and usable without horizontal
scrolling.

## Accessibility

Buttons MUST contain understandable text or accessible labels.

The task input MUST have an accessible label or description.

Keyboard users SHOULD be able to access the application's interactive
controls.

Visible focus indicators SHOULD NOT be removed.

## Application Behavior

JavaScript will control:

- Creating tasks
- Completing tasks
- Returning completed tasks to active status
- Deleting tasks
- Filtering tasks
- Updating the task counter
- Saving tasks to localStorage
- Loading tasks from localStorage

The interface SHOULD update immediately after a user action without
requiring the page to reload.

## Storage Design

Tasks MUST be stored in browser localStorage.

Each task SHOULD contain enough information to determine:

- A unique identifier
- The task text
- Whether the task is completed

Example conceptual task structure:

{
  "id": 1,
  "text": "Finish assignment",
  "completed": false
}

The exact JavaScript implementation may vary as long as it satisfies
the requirements.

## Design Constraints

The application SHOULD remain intentionally small.

Do not add additional pages, navigation menus, account systems,
animations, or other features unless required by a higher-authority
specification.