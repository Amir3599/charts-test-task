import React, { useEffect, useState } from 'react'
import ChartContainer from '~/components/charts/ChartContainer';
import type { ChartDefinition } from '~/types/chart';

import rawData from "~/data/data.json";
import { parseCharts } from '~/utils/parseData';

const ChartsPageContent = () => {

    const [charts, setCharts] = useState<ChartDefinition[]>([]);

    useEffect(() => {
        try {
            const parsed = parseCharts(rawData);
            setCharts(parsed);
        } catch (err) {
            console.error(err);
        }
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 py-10">
            <div className="max-w-6xl mx-auto sm:px-6">
                <h1 className="text-3xl font-extrabold text-gray-800 mb-10 text-center">
                    📊 Charts Dashboard
                </h1>

                <div className="grid gap-10">
                    {charts.map((chart, idx) => (
                        <ChartContainer key={idx} chart={chart} />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ChartsPageContent