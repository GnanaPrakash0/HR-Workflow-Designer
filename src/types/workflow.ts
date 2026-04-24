import type { Node, Edge } from "@xyflow/react";

export type WorkflowNode = Node;
export type WorkflowEdge = Edge;

export interface NodeData {
  label?: string;
  assignee?: string;
  approver?: string;
  api?: string;
}