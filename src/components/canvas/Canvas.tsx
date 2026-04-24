import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
} from "@xyflow/react";

import type {
  Node,
  Edge,
  Connection,
  NodeChange,
  EdgeChange,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

import { useCallback } from "react";
import { useWorkflowStore } from "../../store/workflowStore";

// 🔥 Custom Nodes
import StartNode from "../nodes/StartNode";
import TaskNode from "../nodes/TaskNode";
import ApprovalNode from "../nodes/ApprovalNode";
import AutomatedNode from "../nodes/AutomatedNode";
import EndNode from "../nodes/EndNode";

const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
};

let id = 0;
const getId = () => `${id++}`;

export default function Canvas() {
  const {
    nodes,
    edges,
    setNodes,
    setEdges,
    setSelectedNode,
  } = useWorkflowStore();

  // ✅ Node changes (drag, move, etc.)
  const onNodesChange = useCallback(
    (changes: NodeChange[]) => {
      setNodes(applyNodeChanges(changes, nodes));
    },
    [nodes, setNodes]
  );

  // ✅ Edge changes
  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      setEdges(applyEdgeChanges(changes, edges));
    },
    [edges, setEdges]
  );

  // ✅ Connect nodes
  const onConnect = useCallback(
    (params: Connection) => {
      setEdges(addEdge(params, edges));
    },
    [edges, setEdges]
  );

  // ✅ Drag over canvas
  const onDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  };

  // ✅ Drop new node (FIXED POSITIONING)
  const onDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();

    const type = event.dataTransfer.getData("application/reactflow");
    if (!type) return;

    const bounds = event.currentTarget.getBoundingClientRect();

    const position = {
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    };

    const newNode: Node = {
      id: getId(),
      type,
      position,
      data: {
        label: type,
        width: 120,
        active: false,
      },
    };

    setNodes([...nodes, newNode]);
  };

  // ✅ Delete nodes (keyboard or API)
  const onNodesDelete = useCallback(
    (deleted: Node[]) => {
      setNodes(nodes.filter((n) => !deleted.some((d) => d.id === n.id)));

      // also remove related edges
      setEdges(
        edges.filter(
          (e) =>
            !deleted.some(
              (d) => d.id === e.source || d.id === e.target
            )
        )
      );
    },
    [nodes, edges, setNodes, setEdges]
  );

  return (
    <div style={{ height: "100vh", flex: 1 }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onNodesDelete={onNodesDelete}
        onNodeClick={(_, node) => setSelectedNode(node)}
        fitView
      >
        <MiniMap />
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
}