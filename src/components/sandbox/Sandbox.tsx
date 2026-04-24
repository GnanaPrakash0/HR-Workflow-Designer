import { useWorkflowStore } from "../../store/workflowStore";
import { simulateWorkflow } from "../../services/api";

export default function Sandbox() {
  const { nodes, edges } = useWorkflowStore();

  const run = async () => {
    const res = await simulateWorkflow({ nodes, edges });
    alert(res.steps.join("\n"));
  };

  return (
    <div style={{ padding: 10 }}>
      <button onClick={run}>Run Workflow</button>
    </div>
  );
}