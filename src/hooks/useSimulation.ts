import { useWorkflowStore } from "../store/workflowStore";

export function useSimulation() {
  const { nodes, edges, setNodes } = useWorkflowStore();

  const runSimulation = async () => {
    const start = nodes.find((n) => n.type === "start");
    if (!start) return;

    const visited = new Set<string>();
    const queue = [start];

    while (queue.length > 0) {
      const current = queue.shift()!;
      if (visited.has(current.id)) continue;

      visited.add(current.id);

      // 🔥 Highlight node
      setNodes(
        nodes.map((n) =>
          n.id === current.id
            ? { ...n, data: { ...n.data, active: true } }
            : { ...n, data: { ...n.data, active: false } }
        )
      );

      await sleep(800);

      const nextEdges = edges.filter((e) => e.source === current.id);

      nextEdges.forEach((edge) => {
        const next = nodes.find((n) => n.id === edge.target);
        if (next && !visited.has(next.id)) queue.push(next);
      });
    }

    // clear highlight
    setNodes(
      nodes.map((n) => ({
        ...n,
        data: { ...n.data, active: false },
      }))
    );
  };

  return { runSimulation };
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}