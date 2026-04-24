import type { Node, Edge } from "@xyflow/react";

export function validateWorkflow(nodes: Node[], edges: Edge[]) {
  const errors: string[] = [];

  const startNodes = nodes.filter((n) => n.type === "start");
  const endNodes = nodes.filter((n) => n.type === "end");

  if (startNodes.length === 0) {
    errors.push("❌ No Start node found");
  }

  if (startNodes.length > 1) {
    errors.push("❌ Multiple Start nodes found");
  }

  if (endNodes.length === 0) {
    errors.push("❌ No End node found");
  }

  // Check connections
  nodes.forEach((node) => {
    const hasOutgoing = edges.some((e) => e.source === node.id);

    if (node.type !== "end" && !hasOutgoing) {
      errors.push(`❌ Node "${node.data?.label}" is not connected`);
    }
  });

  return errors;
}