import assert from "node:assert/strict";
import test from "node:test";
import { ExperimentStatus, MetricType, getABTestingFramework } from "../lib/ab-testing.ts";

test("A/B helper records events and returns a p-value in range", () => {
  const ab = getABTestingFramework();
  const id = ab.createExperiment({
    name: "synthetic-split",
    description: "Synthetic events only.",
    hypothesis: "Treatment mean differs from baseline.",
    metricName: "latency_ms",
    metricType: MetricType.CONTINUOUS,
    baselineModel: "baseline",
    treatmentModel: "treatment",
    trafficSplit: 0.5,
    minSampleSize: 20,
    maxDurationDays: 7,
    significanceLevel: 0.05,
  });
  ab.startExperiment(id);
  // The splitter hashes the user id. These ids land on opposite sides of a 0.5 split.
  for (const userId of ["id-0", "id-1", "id-2", "id-3", "id-4", "id-5"]) {
    ab.recordEvent(id, userId, 10);
  }
  for (const userId of ["id-100", "id-101", "id-102", "id-103", "id-104", "id-105"]) {
    ab.recordEvent(id, userId, 50);
  }
  const result = ab.analyzeExperiment(id);
  assert.ok(result);
  assert.ok(result.pValue >= 0 && result.pValue <= 1);
  assert.ok(result.baselineCount > 0);
  assert.ok(result.treatmentCount > 0);
  assert.equal(result.baselineCount + result.treatmentCount, 12);
  const stored = ab.getExperiment(id);
  assert.equal(stored?.status, ExperimentStatus.RUNNING);
});
