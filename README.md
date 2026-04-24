# HR Workflow Designer (React + React Flow)

##  Overview

This project is a prototype of an HR Workflow Designer Module, where users can visually create, configure, and simulate workflows such as onboarding, approvals, and automation pipelines.

It is built as part of a full-stack engineering case study focusing on **React architecture, state management, and workflow simulation**.

---

##  Features Implemented

### 🔹 Workflow Canvas

* Drag-and-drop node creation
* Node types:

  * Start Node
  * Task Node
  * Approval Node
  * Automated Node
  * End Node
* Connect nodes using edges
* Delete nodes and edges

---

### 🔹 Node Configuration Panel

* Dynamic form based on node type
* Editable fields:

  * Label
  * Assignee / Approver / API
  * Node size (resizable)
* Real-time updates on canvas

---

### 🔹 Workflow Simulation

* Traverses workflow from Start node
* Highlights nodes step-by-step
* Mimics execution flow

---

### 🔹 State Management

* Centralized using Zustand
* Clean separation of:

  * Canvas logic
  * Node logic
  * Simulation logic

---

##  Architecture

The project follows a **modular and scalable structure**:

```
src/
 ├── components/
 │   ├── canvas/
 │   ├── nodes/
 │   ├── forms/
 │   ├── sidebar/
 │   └── sandbox/
 ├── hooks/
 │   ├── useWorkflow.ts
 │   └── useSimulation.ts
 ├── store/
 │   └── workflowStore.ts
 ├── types/
 ├── services/
 └── utils/
```

### Key Design Decisions

* **Zustand for state** → lightweight, scalable
* **Custom node components** → reusable & extendable
* **Separation of concerns** → UI, logic, state independent
* **React Flow** → for graph rendering and interactions

---

##  Mock API

A lightweight mock API is used for:

* Fetching automation actions
* Simulating workflow execution

(Currently implemented as local mock data)

---

##  How to Run

```bash
# Install dependencies
npm install

# Run project
npm run dev
```

Open:

```
http://localhost:5173
```

---

## What Was Completed

✔ Workflow builder UI
✔ Node configuration panel
✔ Graph connections
✔ Node deletion
✔ Workflow simulation
✔ Modular architecture

---

## What I Would Improve (Given More Time)

* Backend integration (FastAPI / Node)
* Persistent workflow storage
* Advanced validation (cycles, unreachable nodes)
* Undo/Redo functionality
* Export/Import JSON workflows
* Better UI polish and animations

---

## Learnings

* Handling graph-based UI using React Flow
* Managing global state with Zustand
* Designing scalable component architecture
* Implementing workflow traversal logic

---

## Submission Notes

This project focuses on functional completeness, clean architecture, and scalability, aligned with the expectations of the case study.

---

