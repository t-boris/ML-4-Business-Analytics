import React from 'react';

interface DefinitionCardProps {
  term: string;
  definition: string;
  fullWidth?: boolean;
}

export const DefinitionCard: React.FC<DefinitionCardProps> = ({
  term,
  definition,
  fullWidth = false
}) => (
  <div
    className={`bg-brand-gray-darker p-4 rounded border border-gray-700 ${
      fullWidth ? 'md:col-span-2' : ''
    } hover:border-brand-blue/50 transition-colors`}
  >
    <strong className="text-brand-blue-light block mb-1 text-sm">{term}</strong>
    <p className="text-xs text-brand-gray leading-relaxed">{definition}</p>
  </div>
);

export default DefinitionCard;
