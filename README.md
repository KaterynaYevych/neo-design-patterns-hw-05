# Домашнє завдання до Теми 5

Структурні патерни:

- Фасад
- Адаптер

## Структура проєкту

```text
src/
  DirectoryAnalyzer.ts
  DirectoryReport.ts
  ReportAdapter.ts
  JsonReportAdapter.ts
  CsvReportAdapter.ts
  XmlReportAdapter.ts
  AnalyzerFacade.ts
  ReportManager.ts
  main.ts
```

## Запуск

```bash
npx ts-node main.ts
npx ts-node main.ts ./src json
npx ts-node main.ts ./src csv
npx ts-node main.ts ./src xml
```

Перший аргумент — шлях до директорії для аналізу.
Другий аргумент — формат звіту: `json`, `csv` або `xml`.

Згенеровані звіти зберігаються в директорії `reports/`.
