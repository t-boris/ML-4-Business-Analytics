import React from 'react';

interface ProsConsProps {
  title: string;
  pros: string[];
  cons: string[];
}

export const ProsCons: React.FC<ProsConsProps> = ({ title, pros, cons }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
    <div className="bg-green-900/20 p-5 rounded-lg border border-green-500/30">
      <strong className="text-green-400 block mb-3 text-sm uppercase tracking-wider flex items-center gap-2">
        When to use {title}
      </strong>
      <ul className="space-y-2 text-sm text-gray-300">
        {pros.map((p, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="text-green-500 mt-1">+</span>
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
    <div className="bg-red-900/20 p-5 rounded-lg border border-red-500/30">
      <strong className="text-red-400 block mb-3 text-sm uppercase tracking-wider flex items-center gap-2">
        When NOT to use {title}
      </strong>
      <ul className="space-y-2 text-sm text-gray-300">
        {cons.map((c, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="text-red-400 mt-1">-</span>
            <span>{c}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default ProsCons;
