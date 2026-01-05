// open-pdf.ts
import { spawn } from "child_process";

function openPS(filePath: string): void {
  // filePath can be from any folder, just give full path
  spawn("explorer.exe", [filePath], {
    detached: true,
    stdio: "ignore",
  }).unref();
}

// Example: your resume
openPS("C:\\Pytest\\test-script.ps1");
