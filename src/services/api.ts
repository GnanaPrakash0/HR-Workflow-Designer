export const simulateWorkflow = async (workflow: any) => {
  return {
    steps: workflow.nodes.map((n: any) => `Executed ${n.data.label}`),
  };
};