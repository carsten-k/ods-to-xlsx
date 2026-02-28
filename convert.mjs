import { execSync } from "child_process";
import { readdirSync, statSync } from "fs";
import { dirname, join } from "path";

function convertOdsToXlsx(filePath) {
  const dir = dirname(filePath);
  try {
    execSync(
      `soffice --headless --convert-to xlsx --outdir "${dir}" "${filePath}"`,
      { stdio: "inherit" },
    );
  } catch (error) {
    console.error(`Error converting ${filePath}: ${error.message}`);
  }
}

function walkDir(dir) {
  const files = readdirSync(dir);
  files.forEach((file) => {
    const fullPath = join(dir, file);
    if (statSync(fullPath).isDirectory()) {
      walkDir(fullPath);
    } else if (fullPath.endsWith(".ods")) {
      convertOdsToXlsx(fullPath);
    }
  });
}

console.log("Converting all ODS files to XLSX in folder " + process.cwd());
walkDir(process.cwd());
console.log("Conversion finished");
