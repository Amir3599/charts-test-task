import { useRef, useEffect } from "react";
import * as d3 from "d3";
import useResizeObserver from "../../hooks/useResizeObserver";

type Props = {
    isFullScreen?: boolean
    data: [number, (number | null)[]][];
};

const colors = ["#2563eb", "#16a34a", "#dc2626"];
const labels = ["Series 1", "Series 2", "Series 3"];

export default function MultiSeriesChart({ data, isFullScreen }: Props) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const popoverRef = useRef<HTMLDivElement>(null);
    const dimensions = useResizeObserver(containerRef);

    useEffect(() => {
        if (!dimensions || !canvasRef.current || !popoverRef.current) return;

        const { width, height } = dimensions;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // اضافه کردن padding برای فضای برچسب‌ها
        const padding = { top: 10, right: 10, bottom: 30, left: 40 };
        canvas.width = width;
        canvas.height = height;

        // Initial scales with padding
        const xDomain = d3.extent(data, (d) => d[0]) as [number, number] || [0, 1];
        const yDomain = [
            d3.min(data.flatMap((d) => d[1].filter((v): v is number => v !== null))) ?? 0,
            d3.max(data.flatMap((d) => d[1].filter((v): v is number => v !== null))) ?? 1,
        ] as [number, number];

        let xScale = d3
            .scaleLinear()
            .domain(xDomain)
            .range([padding.left, width - padding.right]);
        let yScale = d3
            .scaleLinear()
            .domain(yDomain)
            .nice()
            .range([height - padding.bottom, padding.top]);

        // Axes (فقط برای تنظیمات اولیه)
        const xAxis = d3.axisBottom<number>(xScale).ticks(10);
        const yAxis = d3.axisLeft<number>(yScale).ticks(10);

        // Zoom behavior with increased scaleExtent
        const zoom = d3
            .zoom<HTMLCanvasElement, unknown>()
            .scaleExtent([1, 20]) // افزایش حداکثر زوم به 20x
            .translateExtent([
                [padding.left, padding.top],
                [width - padding.right, height - padding.bottom],
            ]) // محدود کردن پان با padding
            .on("zoom", (event) => {
                const transform = event.transform;
                xScale = transform.rescaleX(
                    d3.scaleLinear().domain(xDomain).range([padding.left, width - padding.right])
                );
                yScale = transform.rescaleY(
                    d3.scaleLinear().domain(yDomain).range([height - padding.bottom, padding.top])
                );
                draw();
            });

        d3.select(canvas).call(zoom as any);

        // Draw function
        const draw = () => {
            ctx.clearRect(0, 0, width, height);

            // Clip area to prevent drawing outside chart area
            ctx.save();
            ctx.beginPath();
            ctx.rect(padding.left, padding.top, width - padding.left - padding.right, height - padding.top - padding.bottom);
            ctx.clip();

            // Draw lines (data) first
            colors.forEach((color, idx) => {
                ctx.beginPath();
                let firstPoint = true;
                data.forEach((d) => {
                    const y = d[1][idx];
                    if (y !== null) {
                        const x = xScale(d[0]);
                        const yPos = yScale(y);
                        if (firstPoint) {
                            ctx.moveTo(x, yPos);
                            firstPoint = false;
                        } else {
                            ctx.lineTo(x, yPos);
                        }
                    }
                });
                ctx.lineWidth = 2;
                ctx.strokeStyle = color;
                ctx.stroke();
            });

            ctx.restore();

            // Draw axes on top
            ctx.save();
            ctx.strokeStyle = "#000";
            ctx.lineWidth = 1;
            ctx.font = "12px sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "top";

            // X-axis
            ctx.beginPath();
            ctx.moveTo(padding.left, height - padding.bottom);
            ctx.lineTo(width - padding.right, height - padding.bottom);
            const xTicks = xScale.ticks(10) as number[];
            xTicks.forEach((tick) => {
                const x = xScale(tick);
                ctx.moveTo(x, height - padding.bottom);
                ctx.lineTo(x, height - padding.bottom - 5); // تیک‌ها
                ctx.fillText(tick.toFixed(2), x, height - padding.bottom + 5); // برچسب‌ها زیر محور
            });
            ctx.stroke();

            // Y-axis
            ctx.beginPath();
            ctx.moveTo(padding.left, padding.top);
            ctx.lineTo(padding.left, height - padding.bottom);
            const yTicks = yScale.ticks(10) as number[];
            yTicks.forEach((tick) => {
                const y = yScale(tick);
                ctx.moveTo(padding.left, y);
                ctx.lineTo(padding.left + 5, y); // تیک‌ها
                ctx.textAlign = "right";
                ctx.textBaseline = "middle";
                ctx.fillText(tick.toFixed(2), padding.left - 5, y); // برچسب‌ها چپ محور
            });
            ctx.stroke();

            ctx.restore();
        };

        draw();

        // Popover interaction
        const popover = d3.select(popoverRef.current);
        d3.select(canvas)
            .on("mousemove", function (event) {
                const [mouseX, mouseY] = d3.pointer(event);
                const x0 = xScale.invert(mouseX);
                const bisect = d3.bisector((d: [number, (number | null)[]]) => d[0]).left;
                const i = bisect(data, x0, 1);
                const d0 = data[i - 1];
                const d1 = data[i] || d0;
                const d = x0 - d0[0] > d1[0] - x0 ? d1 : d0;

                popover
                    .style("display", "block")
                    .style("left", `${mouseX + 10}px`)
                    .style("top", `${mouseY - 20}px`)
                    .html(`
            <div class="p-2 bg-white shadow-md rounded-md border border-gray-200">
              <div class="font-bold">X: ${d[0].toFixed(2)}</div>
              ${d[1]
                            .map(
                                (v, idx) =>
                                    v !== null
                                        ? `<div class="flex items-center">
                          <span class="w-3 h-3 rounded-sm mr-1" style="background-color: ${colors[idx]}"></span>
                          ${labels[idx]}: ${v.toFixed(2)}
                        </div>`
                                        : ""
                            )
                            .join("")}
            </div>
          `);
            })
            .on("mouseleave", () => {
                popover.style("display", "none");
            });

    }, [data, dimensions]);

    return (
        <div className="relative h-full">
            <div className="flex space-x-6 mb-4 justify-center">
                {labels.map((label, i) => (
                    <div key={i} className={`flex items-center space-x-2 cursor-pointer`}>
                        <span className="w-4 h-4 rounded-sm" style={{ backgroundColor: colors[i] }}></span>
                        <span className="text-sm text-gray-700">{label}</span>
                    </div>
                ))}
            </div>
            <div ref={containerRef} className={`w-full relative ${isFullScreen ? "h-full" : "h-80"}`}>
                <canvas ref={canvasRef} className="w-full h-full"></canvas>
                <div ref={popoverRef} className="absolute pointer-events-none" style={{ display: "none" }}></div>
            </div>
        </div>
    );
}