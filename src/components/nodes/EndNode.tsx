import { Handle, Position } from "@xyflow/react";

export default function EndNode({ data }: any) {
  return (
    <div
      style={{
        padding: "10px",
        borderRadius: "8px",
        background: "#f44336",
        color: "#fff",
        width: data.width || 120,
        textAlign: "center",
        fontWeight: "bold",
      }}
    >
      {data.label || "End"}

      {/* Only input */}
      <Handle type="target" position={Position.Top} />
    </div>
  );
}