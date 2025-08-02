export type SingleSeriesData = [number, number | null];

export type MultiSeriesData = [number, (number | null)[]];

export interface ChartDefinition {
    title: string;
    data: (SingleSeriesData | MultiSeriesData)[];
}
