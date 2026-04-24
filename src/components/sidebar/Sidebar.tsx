export default function Sidebar() {
  const types = ["start", "task", "approval", "automated", "end"];

  return (
    <div
      style={{
        width: 220,
        padding: 15,
        background: "#111827",
        color: "white",
        borderRight: "1px solid #1f2937",
      }}
    >
      <h3 style={{ marginBottom: 20 }}>Nodes</h3>

      {types.map((type) => (
        <div
          key={type}
          draggable
          onDragStart={(e) =>
            e.dataTransfer.setData("application/reactflow", type)
          }
          style={{
            padding: 12,
            marginBottom: 10,
            borderRadius: 6,
            background: "#1f2937",
            textAlign: "center",
            cursor: "grab",
          }}
        >
          {type}
        </div>
      ))}
    </div>
  );
}