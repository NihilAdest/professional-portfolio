# Task Tracker Requirements

## Purpose

The purpose of this application is to provide a simple browser-based
Task Tracker. Users can create, complete, delete, and filter tasks.

The application is also intended to demonstrate spec-driven development,
where an AI coding agent follows written requirements instead of making
its own product decisions.

## Functional Requirements

### REQ-1: Create Tasks

Users MUST be able to create a new task by entering text into a task
input field and selecting an Add Task button.

Pressing Enter while the task input is selected SHOULD also create
the task.

Empty tasks MUST NOT be created.

### REQ-2: Task Length

A task MUST NOT contain more than 100 characters.

If the user attempts to enter a task longer than 100 characters,
the application MUST prevent additional characters from being entered.

### REQ-3: Display Tasks

Created tasks MUST appear in the task list.

Each task MUST display:

- The task text
- A control for marking the task complete
- A control for deleting the task

### REQ-4: Complete Tasks

Users MUST be able to mark a task as completed.

Completed tasks MUST be visually distinguishable from active tasks.

Users MUST also be able to change a completed task back to active.

### REQ-5: Delete Tasks

Users MUST be able to permanently delete individual tasks.

Deleting one task MUST NOT affect other tasks.

### REQ-6: Persistent Storage

Tasks MUST be stored using browser localStorage.

Tasks MUST remain available after:

- Refreshing the page
- Closing and reopening the browser

Changes to task completion status MUST also be saved.

Deleted tasks MUST be removed from storage.

### REQ-7: Task Filters

The application MUST provide three filters:

- All
- Active
- Completed

The All filter MUST display every task.

The Active filter MUST display only incomplete tasks.

The Completed filter MUST display only completed tasks.

### REQ-8: Task Counter

The application MUST display the number of active tasks remaining.

The counter MUST update whenever a task is:

- Added
- Completed
- Changed back to active
- Deleted

## Non-Functional Requirements

### NFR-1: Simplicity

The application SHOULD have a simple interface that can be understood
without instructions.

### NFR-2: Responsiveness

The application SHOULD remain usable on both desktop and mobile-sized
browser windows.

### NFR-3: Accessibility

Interactive controls SHOULD have clear labels.

Text SHOULD maintain sufficient contrast against its background.

### NFR-4: Performance

User actions SHOULD update the interface immediately without requiring
a page reload.

## Non-Goals

The application MUST NOT include:

- User accounts
- Cloud synchronization
- A backend server
- A database
- AI-generated tasks
- Multiple task lists
- Due dates
- Notifications
- Task sharing

These features are outside the scope of this project.