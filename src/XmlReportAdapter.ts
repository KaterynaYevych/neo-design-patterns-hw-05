import { DirectoryReport } from "./DirectoryReport";
import { ReportAdapter } from "./ReportAdapter";

export class XmlReportAdapter implements ReportAdapter {
  export(report: DirectoryReport): string {
    const extensions = Object.entries(report.extensions)
      .map(
        ([extension, count]) =>
          `    <extension name="${this.escapeXml(extension)}" count="${count}"/>`
      )
      .join("\n");

    return [
      '<?xml version="1.0" encoding="UTF-8"?>',
      "<report>",
      `  <files>${report.files}</files>`,
      `  <directories>${report.directories}</directories>`,
      `  <totalSize>${report.totalSize}</totalSize>`,
      "  <extensions>",
      extensions,
      "  </extensions>",
      "</report>",
    ].join("\n");
  }

  private escapeXml(value: string): string {
    return value
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }
}
