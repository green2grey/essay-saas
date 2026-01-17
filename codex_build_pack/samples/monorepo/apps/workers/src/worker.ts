import { Worker } from "@temporalio/worker";
import * as workflows from "./workflows";
import * as activities from "./activities";

async function main() {
  const address = process.env.TEMPORAL_ADDRESS || "localhost:7233";
  const namespace = process.env.TEMPORAL_NAMESPACE || "default";

  const worker = await Worker.create({
    workflowsPath: require.resolve("./workflows"),
    activities,
    taskQueue: process.env.TEMPORAL_TASK_QUEUE_RUN || "run-tq",
    namespace,
    // connection options are taken from env by Temporal SDK in many setups; keep configurable
    // For Temporal Cloud: use mTLS or API key as required.
  });

  await worker.run();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
