import { describe, expect, it } from "vitest";
import { sampleData } from "../test-fixtures";
import { buildChartRows } from "./chartData";

describe("savings chart rows", () => {
  it("keeps recorded balances when a newly added source has no historical value", () => {
    const data = sampleData();
    data.sources.push({ id: "new", name: "New source" });

    const rows = buildChartRows(data, null, "en");

    expect(rows[0]).toMatchObject({
      "balance-bank": 100,
      "balance-cash": 200,
      "balance-new": null,
    });
  });
});
