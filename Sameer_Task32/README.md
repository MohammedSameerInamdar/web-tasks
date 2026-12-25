# Task: Identifying APIs for To-Do List App with Express.js

## Overview
This task is only about **planning** the APIs of a To-Do List app (no implementation). The full plan is in the Google Doc (the link is given in the submission portal). The same document is also in this folder as `To-Do_List_API_Plan.docx`.

## What the document contains
1. Objective and the features the app needs
2. Task data model (id, title, description, completed, createdAt, updatedAt)
3. API summary table
4. Details of every API: endpoint URL, HTTP method, request body format, expected responses (success and errors) and the reasoning behind it
5. Logic for generating a unique id for each task
6. Standard error format and status codes
7. How the APIs together fulfil the CRUD operations
8. RESTful design principles used
9. Potential challenges and the planned solutions
10. Suggested folder structure for the implementation

## The identified APIs
| Operation | Method | Endpoint | Success status |
|---|---|---|---|
| Add a task | POST | /api/tasks | 201 Created |
| Get all tasks (filter, search, sort) | GET | /api/tasks | 200 OK |
| Get one task | GET | /api/tasks/:id | 200 OK |
| Update a task (full) | PUT | /api/tasks/:id | 200 OK |
| Update a task (partly, e.g. mark as done) | PATCH | /api/tasks/:id | 200 OK |
| Delete a task | DELETE | /api/tasks/:id | 200 OK |
| Delete all completed tasks | DELETE | /api/tasks?completed=true | 200 OK |

## Key decisions
- **RESTful URLs:** the resource name is a plural noun (`tasks`) and the HTTP method tells the action.
- **POST / GET / PUT / PATCH / DELETE** are used for create / read / replace / change a part / remove.
- **Unique id:** a UUID v4 made by the server with `crypto.randomUUID()`, so ids never repeat, even after a restart.
- **PATCH for the checkbox:** only the changed field is sent, so nothing else can be overwritten by mistake.
- **Bulk delete needs `completed=true`:** so a plain `DELETE /api/tasks` can never remove everything by mistake.
- **One error format** (`status`, `error`, `message`, `details`) for all the errors.

## Folder contents
- README.md
- To-Do_List_API_Plan.docx (the planning document)
