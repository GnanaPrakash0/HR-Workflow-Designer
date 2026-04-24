import Canvas from "./components/canvas/Canvas";
import Sidebar from "./components/sidebar/Sidebar";
import NodeFormPanel from "./components/forms/NodeFormPanel";
import { useWorkflowStore } from "./store/workflowStore";

export default function App() {
  const { nodes } = useWorkflowStore();

  const run = () => {
    console.log("Running workflow...");
    nodes.forEach((n) => console.log(n.type, n.data));
  };

  return (
    <div style={{ display: "flex", height: "100vh", background: "#0f172a" }}>
      <Sidebar />

      <div style={{ flex: 1, position: "relative" }}>
        {/* Run Button */}
        <button
          onClick={run}
          style={{
            position: "absolute",
            top: 15,
            right: 260,
            zIndex: 10,
            padding: "8px 16px",
            background: "#22c55e",
            border: "none",
            borderRadius: 6,
            color: "white",
            cursor: "pointer",
          }}
        >
          ▶ Run
        </button>

        <Canvas />
      </div>

      <NodeFormPanel />
    </div>
  );
}