import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const cypressCli = fileURLToPath(
  new URL("../node_modules/cypress/bin/cypress", import.meta.url),
);
const viteCli = fileURLToPath(
  new URL("../node_modules/vite/bin/vite.js", import.meta.url),
);
const action = process.argv[2] ?? "run";
const forwardedArguments = process.argv.slice(3);
const childEnvironment = { ...process.env };
const applicationUrl = "http://127.0.0.1:5173";

// Certains environnements de développement définissent cette variable pour
// leurs propres processus Electron. Cypress doit démarrer en mode application.
delete childEnvironment.ELECTRON_RUN_AS_NODE;

const sleep = (duration) =>
  new Promise((resolve) => setTimeout(resolve, duration));

async function applicationIsReady() {
  try {
    const response = await fetch(applicationUrl);
    return response.ok;
  } catch {
    return false;
  }
}

async function waitForApplication() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    if (await applicationIsReady()) return;
    await sleep(250);
  }
  throw new Error(`Le serveur Vite ne répond pas sur ${applicationUrl}.`);
}

let viteProcess;
let result;

try {
  if (!(await applicationIsReady())) {
    viteProcess = spawn(
      process.execPath,
      [viteCli, "--host", "127.0.0.1", "--port", "5173"],
      {
        env: childEnvironment,
        stdio: "inherit",
      },
    );
    await waitForApplication();
  }

  result = spawnSync(
    process.execPath,
    [cypressCli, action, ...forwardedArguments],
    {
      env: childEnvironment,
      stdio: "inherit",
    },
  );
} finally {
  viteProcess?.kill();
}

if (result.error) throw result.error;
process.exit(result.status ?? 1);
