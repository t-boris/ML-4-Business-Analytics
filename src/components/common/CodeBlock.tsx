import React from 'react';

interface CodeBlockProps {
  title: string;
  code: string;
  description?: string;
  language?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  title,
  code,
  description,
  language = 'python'
}) => (
  <div className="bg-brand-gray-darker rounded-lg border border-brand-gray-dark overflow-hidden flex flex-col my-4 shadow-lg">
    <div className="bg-brand-gray-dark px-4 py-2 text-xs font-bold text-gray-300 border-b border-gray-700 flex justify-between items-center">
      <span>{title}</span>
      <span className="text-gray-500 font-mono">{language}</span>
    </div>
    <div className="p-4 overflow-x-auto bg-[#1e1e1e]">
      <pre className="text-sm font-mono text-green-300 whitespace-pre leading-relaxed">
        {code}
      </pre>
    </div>
    {description && (
      <div className="p-3 bg-brand-gray-dark border-t border-gray-700 text-xs text-brand-gray italic">
        {description}
      </div>
    )}
  </div>
);

export default CodeBlock;
