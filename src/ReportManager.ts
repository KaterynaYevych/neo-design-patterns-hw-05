import { ReportAdapter } from "./ReportAdapter";
import { JsonReportAdapter } from "./JsonReportAdapter";
import { CsvReportAdapter } from "./CsvReportAdapter";
import { XmlReportAdapter } from "./XmlReportAdapter";
import { AnalyzerFacade } from "./AnalyzerFacade";
import * as fs from "fs";
import * as path from "path";

export class ReportManager {
  private static readonly REPORTS_DIR = "reports";
  private adapter: ReportAdapter;
  private fileExtension: string;
  private facade: AnalyzerFacade;

  constructor(format: string = "json") {
    this.initReportsDirectory();
    [this.adapter, this.fileExtension] = this.getAdapter(format);
    this.facade = new AnalyzerFacade(this.adapter);
  }

  generateReport(targetPath: string): void {
    try {
      const report = this.facade.generateReport(targetPath);
      const filePath = path.join(
        ReportManager.REPORTS_DIR,
        this.createReportFileName()
      );

      fs.writeFileSync(filePath, report, "utf-8");

      console.log(`Report generated successfully: ${filePath}`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);

      console.error(`Failed to generate report: ${message}`);
    }
  }

  private initReportsDirectory(): void {
    fs.mkdirSync(ReportManager.REPORTS_DIR, { recursive: true });
  }

  private getAdapter(format: string): [ReportAdapter, string] {
    const normalizedFormat = format.toLowerCase();

    switch (normalizedFormat) {
      case "json":
        return [new JsonReportAdapter(), "json"];
      case "csv":
        return [new CsvReportAdapter(), "csv"];
      case "xml":
        return [new XmlReportAdapter(), "xml"];
      default:
        throw new Error(`Unsupported report format: ${format}`);
    }
  }

  private createReportFileName(): string {
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");

    return `report-${timestamp}.${this.fileExtension}`;
  }
}
