import { Handle, Position } from "@xyflow/react";

export default function ApprovalNode({ data }: any) {
  return (
    <div
      style={{
        padding: "10px",
        borderRadius: "8px",
        background: "#FF9800",
        color: "#fff",
        width: data.width || 120,
        textAlign: "center",
      }}
    >
      <Handle type="target" position={Position.Top} />

      {data.label || "Approval"}

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}