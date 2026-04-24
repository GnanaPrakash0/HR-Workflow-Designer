import { useWorkflowStore } from "../../store/workflowStore";

export default function NodeFormPanel() {
  const {
    selectedNode,
    nodes,
    edges,
    setNodes,
    setEdges,
    setSelectedNode,
    updateNode,
  } = useWorkflowStore();

  if (!selectedNode) {
    return <div style={{ width: 250 }}>Select a node</div>;
  }

  // ✅ SAFE TYPE EXTRACTION
  const type = selectedNode.type ?? "unknown";

  const data = selectedNode.data as any;

  const handleDelete = () => {
    const updatedNodes = nodes.filter(
      (n) => n.id !== selectedNode.id
    );

    const updatedEdges = edges.filter(
      (e) =>
        e.source !== selectedNode.id &&
        e.target !== selectedNode.id
    );

    setNodes(updatedNodes);
    setEdges(updatedEdges);
    setSelectedNode(null);
  };

  return (
    <div style={{ width: 250, padding: 10 }}>
      {/* ✅ USE SAFE TYPE */}
      <h3>{type.toUpperCase()}</h3>

      {/* Label */}
      <input
        value={data.label || ""}
        onChange={(e) =>
          updateNode(selectedNode.id, {
            label: e.target.value,
          })
        }
      />

      {/* Resize */}
      <input
        type="range"
        min={100}
        max={300}
        value={data.width || 120}
        onChange={(e) =>
          updateNode(selectedNode.id, {
            width: Number(e.target.value),
          })
        }
      />

      {/* Task */}
      {type === "task" && (
        <input
          placeholder="Assignee"
          value={data.assignee || ""}
          onChange={(e) =>
            updateNode(selectedNode.id, {
              assignee: e.target.value,
            })
          }
        />
      )}

      {/* Approval */}
      {type === "approval" && (
        <input
          placeholder="Approver"
          value={data.approver || ""}
          onChange={(e) =>
            updateNode(selectedNode.id, {
              approver: e.target.value,
            })
          }
        />
      )}

      {/* Automated */}
      {type === "automated" && (
        <input
          placeholder="API"
          value={data.api || ""}
          onChange={(e) =>
            updateNode(selectedNode.id, {
              api: e.target.value,
            })
          }
        />
      )}

      {/* Delete */}
      <button
        style={{
          marginTop: 15,
          background: "red",
          color: "white",
        }}
        onClick={handleDelete}
      >
        🗑 Delete Node
      </button>
    </div>
  );
}