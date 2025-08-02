// نقطه‌ای از داده برای یک سری تکی
export type SingleSeriesData = [number, number | null];

// نقطه‌ای از داده برای چند سری (۳ سری)
export type MultiSeriesData = [number, (number | null)[]];

// تعریف چارت (یا تک‌سری یا چند‌سری)
export interface ChartDefinition {
    title: string;
    data: (SingleSeriesData | MultiSeriesData)[];
}
