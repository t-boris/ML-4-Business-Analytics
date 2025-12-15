import React from 'react';

interface SectionHeaderProps {
  title: string;
  number?: string | number;
  color?: 'blue' | 'green' | 'purple' | 'orange' | 'yellow';
}

const colorMap: Record<string, string> = {
  blue: 'bg-brand-blue',
  green: 'bg-green-500',
  purple: 'bg-purple-500',
  orange: 'bg-orange-500',
  yellow: 'bg-yellow-500',
};

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  number,
  color = 'blue'
}) => (
  <div className="flex items-center gap-4 mb-6">
    <div className={`${colorMap[color]} h-8 w-1`} />
    <h3 className="text-2xl font-semibold text-white">
      {number && `${number}. `}
      {title}
    </h3>
  </div>
);

export default SectionHeader;
