export function todoRunAll(): void {
  console.log("TODO run all...");
}

// Learn more at https://docs.deno.com/runtime/manual/examples/module_metadata#concepts
if (import.meta.main) {
  todoRunAll();
}
