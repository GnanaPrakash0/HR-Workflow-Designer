#!/bin/bash

echo "Setting up project structure..."

# Move into src (create if missing)
mkdir -p src

cd src || exit

# Main folders
mkdir -p components
mkdir -p components/nodes
mkdir -p components/canvas
mkdir -p components/sidebar
mkdir -p components/forms
mkdir -p components/sandbox

mkdir -p hooks
mkdir -p store
mkdir -p services
mkdir -p types
mkdir -p utils

# Create component files

touch components/canvas/Canvas.tsx
touch components/sidebar/Sidebar.tsx
touch components/forms/NodeFormPanel.tsx
touch components/sandbox/Sandbox.tsx

# Node components
touch components/nodes/StartNode.tsx
touch components/nodes/TaskNode.tsx
touch components/nodes/ApprovalNode.tsx
touch components/nodes/AutomatedNode.tsx
touch components/nodes/EndNode.tsx

# Hooks
touch hooks/useWorkflow.ts
touch hooks/useSimulation.ts

# Store
touch store/workflowStore.ts

# Services (mock API layer)
touch services/api.ts

# Types
touch types/workflow.ts

# Utils
touch utils/validator.ts

# Root files (if not present)
touch App.tsx
touch main.tsx

cd ..

echo "Structure created successfully."