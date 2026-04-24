import { useWorkflowStore } from "../store/workflowStore";
import type { Node, Edge } from "@xyflow/react";

export function useWorkflow() {
  const { nodes, edges, setNodes, setEdges } = useWorkflowStore();

  // FIXED (no function update)
  const addNode = (node: Node) => {
    setNodes([...nodes, node]);
  };

  const addEdge = (edge: Edge) => {
    setEdges([...edges, edge]);
  };

  const getStartNode = () => {
    return nodes.find((n) => n.type === "start");
  };

  const getNextNodes = (nodeId: string) => {
    return edges
      .filter((e) => e.source === nodeId)
      .map((e) => nodes.find((n) => n.id === e.target))
      .filter(Boolean) as Node[];
  };

  return {
    nodes,
    edges,
    addNode,
    addEdge,
    getStartNode,
    getNextNodes,
  };
}