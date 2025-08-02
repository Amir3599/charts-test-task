import type { ChartDefinition, MultiSeriesData, SingleSeriesData } from "~/types/chart";

// تشخیص اینکه چندسری هست یا نه
export function isMultiSeries(data: (SingleSeriesData | MultiSeriesData)[]): data is MultiSeriesData[] {
    return Array.isArray(data[0][1]);
}

// اعتبارسنجی داده‌ها
export function parseCharts(raw: unknown): ChartDefinition[] {
    if (!Array.isArray(raw)) {
        throw new Error("Invalid data format: root is not an array");
    }

    return raw.map((item: any, index: number) => {
        if (typeof item.title !== "string" || !Array.isArray(item.data)) {
            throw new Error(`Invalid chart format at index ${index}`);
        }

        if (isMultiSeries(item.data)) {
            // Multi-series
            (item.data as MultiSeriesData[]).forEach((d: MultiSeriesData, i: number) => {
                if (
                    !Array.isArray(d) ||
                    typeof d[0] !== "number" ||
                    !Array.isArray(d[1]) ||
                    d[1].length !== 3
                ) {
                    throw new Error(`Invalid multi-series data at chart ${index}, row ${i}`);
                }
            });
        } else {
            // Single-series
            (item.data as SingleSeriesData[]).forEach((d: SingleSeriesData, i: number) => {
                if (!Array.isArray(d) || typeof d[0] !== "number") {
                    throw new Error(`Invalid single-series data at chart ${index}, row ${i}`);
                }
            });
        }

        return item as ChartDefinition;
    });
}
