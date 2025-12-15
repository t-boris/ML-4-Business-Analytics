import React from 'react';

interface ParameterSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  formatValue?: (value: number) => string;
  description?: string;
  color?: 'blue' | 'purple' | 'green' | 'yellow' | 'orange';
}

const accentColors: Record<string, string> = {
  blue: 'accent-brand-blue',
  purple: 'accent-purple-500',
  green: 'accent-green-500',
  yellow: 'accent-yellow-500',
  orange: 'accent-orange-500',
};

export const ParameterSlider: React.FC<ParameterSliderProps> = ({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  formatValue = (v) => v.toString(),
  description,
  color = 'blue',
}) => (
  <div>
    <div className="flex justify-between items-center mb-1">
      <label className="text-sm font-bold text-white">{label}</label>
      <span className="text-sm font-mono text-brand-blue-light">
        {formatValue(value)}
      </span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      className={`w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer ${accentColors[color]}`}
    />
    {description && <p className="text-xs text-gray-500 mt-1">{description}</p>}
  </div>
);

export default ParameterSlider;
