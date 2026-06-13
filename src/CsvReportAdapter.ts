import { DirectoryReport } from "./DirectoryReport";
import { ReportAdapter } from "./ReportAdapter";

export class CsvReportAdapter implements ReportAdapter {
  export(report: DirectoryReport): string {
    const lines = [
      "Metric,Value",
      `Total Files,${report.files}`,
      `Total Directories,${report.directories}`,
      `Total Size (bytes),${report.totalSize}`,
      "",
      "Extension,Count",
    ];

    for (const [extension, count] of Object.entries(report.extensions)) {
      lines.push(`${extension},${count}`);
    }

    return lines.join("\n");
  }
}
