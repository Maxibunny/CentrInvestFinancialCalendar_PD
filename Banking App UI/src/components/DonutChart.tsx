import React from 'react';

export interface DonutSlice { value: number; color: string; label: string; id: string; }
interface Props {
  data: DonutSlice[];
  size?: number; stroke?: number;
  onSelect?: (id: string) => void;
  selectedId?: string | string[] | null;
}

export const DonutChart: React.FC<Props> = ({ data, size=220, stroke=24, onSelect, selectedId }) => {
  const total = Math.max(1, data.reduce((s,d)=>s+Math.abs(d.value),0));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;

  const isSelected = (id: string) => {
    if (Array.isArray(selectedId)) {
      return selectedId.includes(id);
    }
    return selectedId === id;
  };

  let acc = 0;
  const slices = data.map((d) => {
    const len = c * (Math.abs(d.value) / total);
    const dash = `${len} ${c-len}`;
    const rot = (acc / total) * 360;
    acc += Math.abs(d.value);
    const selected = isSelected(d.id);
    return (
      <circle
        key={d.id}
        r={r}
        cx={size/2}
        cy={size/2}
        fill="transparent"
        stroke={d.color}
        strokeWidth={selected ? stroke+4 : stroke}
        strokeDasharray={dash}
        transform={`rotate(${rot-90} ${size/2} ${size/2})`}
        className="cursor-pointer transition-[stroke-width] duration-150"
        onClick={() => onSelect?.(d.id)}
      />
    );
  });

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle r={r} cx={size/2} cy={size/2} fill="transparent" stroke="#eee" strokeWidth={stroke} />
        {slices}
      </svg>
    </div>
  );
};