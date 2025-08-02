import { useState } from "react";
import { Maximize2, X } from "lucide-react";
import SingleSeriesChart from "./SingleSeriesChart";
import MultiSeriesChart from "./MultiSeriesChart";
import type { ChartDefinition } from "~/types/chart";

type Props = { chart: ChartDefinition };

export default function ChartContainer({ chart }: Props) {
    const [isFullscreen, setIsFullscreen] = useState(false);
    const isMultiSeries = Array.isArray(chart.data[0][1]);

    return (
        <div
            className={`${isFullscreen
                ? "fixed inset-0 z-50 bg-white p-8"
                : "rounded-2xl shadow-md bg-white border border-gray-200 p-6"
                } transition-transform`}
        >
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-700">{chart.title}</h2>
                <button
                    onClick={() => setIsFullscreen(!isFullscreen)}
                    className="p-2 rounded-md hover:bg-gray-100 cursor-pointer"
                >
                    {isFullscreen ? <X size={20} /> : <Maximize2 size={20} />}
                </button>
            </div>

            <div className={`${isFullscreen ? "h-[80vh]" : ""} w-full`}>
                {isMultiSeries ? (
                    <MultiSeriesChart data={chart.data as any} isFullScreen={isFullscreen} />
                ) : (
                    <SingleSeriesChart data={chart.data as any} isFullScreen={isFullscreen} />
                )}
            </div>
        </div>
    );
}
