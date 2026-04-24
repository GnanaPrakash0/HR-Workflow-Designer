import { Handle, Position } from "@xyflow/react";

export default function AutomatedNode({ data }: any) {
  return (
    <div
      style={{
        padding: "10px",
        borderRadius: "8px",
        background: "#9C27B0",
        color: "#fff",
        width: data.width || 120,
        textAlign: "center",
      }}
    >
      <Handle type="target" position={Position.Top} />

      {data.label || "Automated"}

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}