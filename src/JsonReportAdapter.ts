import { DirectoryReport } from "./DirectoryReport";
import { ReportAdapter } from "./ReportAdapter";

export class JsonReportAdapter implements ReportAdapter {
  export(report: DirectoryReport): string {
    return JSON.stringify(report, null, 2);
  }
}
