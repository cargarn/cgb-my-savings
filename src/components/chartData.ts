import { monthLabel, type SavingsData } from "../model";
import type { Language } from "../i18n";

export function buildChartRows(
  data: SavingsData,
  sourceId: string | null,
  language: Language,
): Record<string, string | number | null>[] {
  const filtered = sourceId !== null;
  const sources = data.sources.filter(
    (source) => !filtered || source.id === sourceId,
  );
  return data.snapshots.map((snapshot) => {
    const row: Record<string, string | number | null> = {
      month: monthLabel(snapshot.month, true, language),
      predicted:
        filtered || snapshot.predicted === null
          ? null
          : snapshot.predicted / 100,
    };
    for (const source of sources) {
      row[`balance-${source.id}`] = Object.hasOwn(snapshot.balances, source.id)
        ? snapshot.balances[source.id] / 100
        : null;
    }
    return row;
  });
}
