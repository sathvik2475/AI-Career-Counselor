// utils/resumeParser.js
import fs from "fs/promises";

export async function parseResume(filePath) {
  try {
    // ✅ Lazy import to avoid pdf-parse test file bug
    const pdfParse = (await import("pdf-parse")).default;

    const pdfBuffer = await fs.readFile(filePath);
    const data = await pdfParse(pdfBuffer);

    const resumeText = data.text.trim();

    console.log("📄 Resume Preview:", resumeText.slice(0, 300) + "...");

    // Optional: delete uploaded file
    await fs.unlink(filePath);

    return resumeText;
  } catch (error) {
    console.error("❌ Error parsing resume:", error);
    throw new Error("Failed to parse resume PDF.");
  }
}
