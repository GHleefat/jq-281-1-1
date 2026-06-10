import { useMemo } from 'react';
import type { RatePoint } from '@/types';

interface MiniChartProps {
  data: RatePoint[];
  isUp: boolean;
  width?: number;
  height?: number;
}

export function MiniChart({ data, isUp, width = 120, height = 40 }: MiniChartProps) {
  const pathData = useMemo(() => {
    if (data.length < 2) return '';
    const rates = data.map((d) => d.rate);
    const min = Math.min(...rates);
    const max = Math.max(...rates);
    const range = max - min || 1;
    const padding = 4;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    const stepX = chartWidth / (data.length - 1);

    const points = rates.map((rate, i) => {
      const x = padding + i * stepX;
      const y = padding + chartHeight - ((rate - min) / range) * chartHeight;
      return { x, y };
    });

    let path = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const curr = points[i];
      const cpx1 = prev.x + stepX / 3;
      const cpx2 = curr.x - stepX / 3;
      path += ` C ${cpx1} ${prev.y}, ${cpx2} ${curr.y}, ${curr.x} ${curr.y}`;
    }

    const firstPoint = points[0];
    const lastPoint = points[points.length - 1];
    const areaPath =
      path +
      ` L ${lastPoint.x} ${height - padding}` +
      ` L ${firstPoint.x} ${height - padding} Z`;

    return { line: path, area: areaPath };
  }, [data, width, height]);

  const color = isUp ? '#10B981' : '#EF4444';
  const gradientId = `mini-chart-grad-${isUp ? 'up' : 'down'}-${Math.random().toString(36).slice(2, 9)}`;

  if (!pathData) return null;

  return (
    <svg width={width} height={height} className="overflow-visible">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d={pathData.area}
        fill={`url(#${gradientId})`}
      />
      <path
        d={pathData.line}
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
