import { execSync } from "child_process";

execSync("npx vite build", { stdio: "inherit" });
console.log("APK web bundle ready (SPA dist/)");
