import { spawn } from "node:child_process";
import { existsSync } from "node:fs";

const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const ucrtBin = "C:\\msys64\\ucrt64\\bin";
if (process.platform === "win32" && existsSync(`${ucrtBin}\\gcc.exe`)) {
  process.env.PATH = `${ucrtBin};${process.env.PATH || ""}`;
}
const children = ["@systems-notebook/api", "@systems-notebook/web"].map((workspace) =>
  spawn(npm, ["run", "dev", "-w", workspace], { stdio: "inherit", shell: process.platform === "win32" }),
);

const stop = () => children.forEach((child) => child.kill());
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
