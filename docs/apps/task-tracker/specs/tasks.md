# Task Tracker Implementation Tasks

## Purpose

This file breaks the Task Tracker requirements and design into
implementation tasks for the coding agent.

Complete the tasks in the order listed below.

## Task 1: Create the HTML Structure

Create the application structure in `index.html`.

Include:

- Application title
- Task input
- Add Task button
- Active task counter
- All filter button
- Active filter button
- Completed filter button
- Task list container

Connect `style.css` and `script.js` to the HTML document.

## Task 2: Create the Application Styling

Create the application's styles in `style.css`.

Implement:

- Dark page background
- Centered application container
- Light text
- Accent styling for buttons
- Individual task items
- Completed task styling
- Filter button styling
- Selected filter styling
- Button hover states
- Button focus states
- Responsive behavior

## Task 3: Implement Task Creation

In `script.js`, implement the ability to create tasks.

The user should be able to:

- Enter text into the task input
- Select the Add Task button to create a task
- Press Enter to create a task

Do not allow empty tasks.

Tasks may contain up to 200 characters.

## Task 4: Render Tasks

Create JavaScript functionality that displays stored tasks in the
task list.

Each rendered task must contain:

- Completion control
- Task text
- Delete button

The interface should update whenever the task data changes.

## Task 5: Implement Task Completion

Allow users to mark tasks as completed.

Allow completed tasks to be changed back to active.

Update the appearance of the task immediately after its status changes.

## Task 6: Implement Task Deletion

Allow users to delete individual tasks.

After deletion:

- Remove the task from the interface
- Remove the task from persistent storage
- Update the active task counter

## Task 7: Implement Persistent Storage

Use browser localStorage to save the task data.

Save data whenever a task is:

- Created
- Completed
- Changed back to active
- Deleted

Load existing task data when the application starts.

## Task 8: Implement Filters

Implement three task filters:

- All
- Active
- Completed

Only tasks matching the currently selected filter should appear.

The selected filter should be visually distinguishable.

## Task 9: Implement the Task Counter

Display the number of incomplete tasks.

Update the counter whenever task data changes.

Use grammatically correct text for singular and plural values.

Examples:

1 task remaining

4 tasks remaining

## Task 10: Test the Application

Verify that:

- Tasks can be created
- Empty tasks cannot be created
- Task length restrictions work
- Tasks can be completed
- Completed tasks can be returned to active
- Tasks can be deleted
- Tasks persist after refreshing the page
- Filters display the correct tasks
- The counter displays the correct number
- The interface works at different browser widths
- No JavaScript errors appear in the browser console

## Task 11: Verify Specification Compliance

Before considering the application complete:

1. Read `AGENTS.md` again.
2. Read `requirements.md` again.
3. Read `design.md` again.
4. Compare the finished implementation against all specifications.
5. Resolve conflicts according to the specification authority rules
   defined in `AGENTS.md`.
6. Do not add functionality that is outside the defined project scope.