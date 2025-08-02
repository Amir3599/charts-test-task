import { useEffect, useState, type RefObject } from "react";

export default function useResizeObserver<T extends HTMLElement>(
    ref: RefObject<T | null>
) {
    const [dimensions, setDimensions] = useState<{ width: number; height: number } | null>(null);

    useEffect(() => {
        if (!ref.current) return;
        const observer = new ResizeObserver((entries) => {
            if (!entries[0]) return;
            const { width, height } = entries[0].contentRect;
            setDimensions({ width, height });
        });
        observer.observe(ref.current);

        return () => {
            observer.disconnect();
        };
    }, [ref]);

    return dimensions;
}
