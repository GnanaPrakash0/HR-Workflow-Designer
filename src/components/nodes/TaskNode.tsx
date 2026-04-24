import { Handle, Position } from "@xyflow/react";

export default function TaskNode({ data }: any) {
  return (
    <div
      style={{
        padding: "10px",
        borderRadius: "8px",
        background: "#2196F3",
        color: "#fff",
        width: data.width || 120,
        textAlign: "center",
      }}
    >
      <Handle type="target" position={Position.Top} />

      {data.label || "Task"}

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}