import { Handle, Position } from "@xyflow/react";

export default function StartNode({ data }: any) {
  return (
    <div
      style={{
        padding: "10px",
        borderRadius: "8px",
        background: "#4CAF50",
        color: "#fff",
        width: data.width || 120,
        textAlign: "center",
        fontWeight: "bold",
      }}
    >
      {data.label || "Start"}

      {/* Only output */}
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}