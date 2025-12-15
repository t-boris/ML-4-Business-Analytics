
import React, { useState } from 'react';

interface CaseStudy {
  id: string;
  title: string;
  icon: string;
  problem: string;
  solution: string;
  features: string[];
  target: string;
  graphType: 'scatter-positive' | 'curve-diminishing' | 'scatter-noise' | 'step-up' | 'time-series';
}

const CASES: CaseStudy[] = [
  {
    id: 'real-estate',
    title: 'Real Estate Valuation',
    icon: '🏠',
    problem: 'A real estate agency needs to suggest listing prices for thousands of homes without sending an appraiser to every single one.',
    solution: 'Use Regression to model the relationship between physical characteristics and recent sale prices.',
    features: ['Square Footage', 'Number of Bedrooms', 'Year Built', 'Distance to City Center'],
    target: 'Sale Price ($)',
    graphType: 'scatter-positive'
  },
  {
    id: 'marketing',
    title: 'Marketing Mix Modeling',
    icon: '📢',
    problem: 'A CMO needs to know how to split the budget between TV, Social Media, and Search Ads to maximize ROI.',
    solution: 'Use Multiple Regression to isolate the impact of each channel on sales, identifying diminishing returns.',
    features: ['TV Spend', 'Social Spend', 'Search Spend', 'Seasonality Index'],
    target: 'Weekly Sales ($)',
    graphType: 'curve-diminishing'
  },
  {
    id: 'supply-chain',
    title: 'Delivery Time Estimation',
    icon: '🚚',
    problem: 'A logistics company wants to give customers accurate "Arrives By" estimates to improve satisfaction.',
    solution: 'Use Regression to predict transit time based on route complexity and conditions.',
    features: ['Distance (km)', 'Traffic Density Score', 'Number of Stops', 'Weather Condition'],
    target: 'Delivery Time (minutes)',
    graphType: 'scatter-noise'
  },
  {
    id: 'hr',
    title: 'Salary Benchmarking',
    icon: '💼',
    problem: 'HR needs to ensure fair pay equity across the organization and generate competitive offers for new hires.',
    solution: 'Use Regression to determine the "market rate" for a role based on qualifications.',
    features: ['Years of Experience', 'Education Level', 'Management Level', 'Performance Rating'],
    target: 'Annual Salary ($)',
    graphType: 'step-up'
  },
  {
    id: 'retail',
    title: 'Demand Forecasting',
    icon: '🛒',
    problem: 'A retailer needs to know how much inventory to stock for the upcoming holiday season to avoid stockouts or overstock.',
    solution: 'Use Regression (Time Series) to predict future demand based on historical trends and calendar events.',
    features: ['Day of Week', 'Is Holiday?', 'Price Discount %', 'Competitor Price'],
    target: 'Units Sold',
    graphType: 'time-series'
  }
];

const CaseGraph: React.FC<{ type: CaseStudy['graphType']; color: string }> = ({ type, color }) => {
    const width = 400;
    const height = 250;
    const padding = 30;

    const generatePoints = () => {
        const points = [];
        switch (type) {
            case 'scatter-positive': // Linear strong
                for(let i=0; i<30; i++) {
                    const x = i/30 * (width - 2*padding);
                    const y = (i/30 * (height - 2*padding)) + (Math.random() * 20 - 10);
                    points.push({cx: x + padding, cy: height - padding - y});
                }
                break;
            case 'curve-diminishing': // Logarithmic
                for(let i=1; i<30; i++) {
                    const x = i/30 * (width - 2*padding);
                    const y = (Math.log(i)/Math.log(30) * (height - 2*padding));
                    points.push({cx: x + padding, cy: height - padding - y});
                }
                break;
            case 'scatter-noise': // Linear weak
                 for(let i=0; i<40; i++) {
                    const x = i/40 * (width - 2*padding);
                    const y = (i/40 * (height - 2*padding)) + (Math.random() * 60 - 30);
                    points.push({cx: x + padding, cy: height - padding - y});
                }
                break;
            case 'step-up': // Clusters
                 for(let i=0; i<30; i++) {
                    const step = Math.floor(i/10); // 0, 1, 2
                    const x = i/30 * (width - 2*padding);
                    const baseY = (step / 2.5) * (height - 2*padding);
                    const y = baseY + (Math.random() * 20);
                    points.push({cx: x + padding, cy: height - padding - y});
                }
                break;
            case 'time-series': // Sine wave
                for(let i=0; i<50; i++) {
                     const x = i/50 * (width - 2*padding);
                     const y = ((Math.sin(i/3) + 1.5) / 3 * (height - 2*padding)) + (i/50 * 50);
                     points.push({cx: x + padding, cy: height - padding - y});
                }
                break;
        }
        return points;
    };

    const points = generatePoints();

    return (
        <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} className="bg-brand-gray-darker rounded border border-brand-gray-dark">
            {/* Axes */}
            <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#6b7280" strokeWidth="2" />
            <line x1={padding} y1={height - padding} x2={padding} y2={padding} stroke="#6b7280" strokeWidth="2" />
            
            {/* Trend Line (Approximate) */}
            {type === 'time-series' ? (
                 <polyline 
                    points={points.map(p => `${p.cx},${p.cy}`).join(' ')}
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                 />
            ) : (
                <line 
                    x1={padding} 
                    y1={height - padding - (type === 'step-up' ? 20 : 10)} 
                    x2={width - padding} 
                    y2={type === 'curve-diminishing' ? height/2 : padding + 20} 
                    stroke={color} 
                    strokeWidth="2" 
                    strokeDasharray="4"
                    opacity="0.5"
                />
            )}

            {/* Points */}
            {type !== 'time-series' && points.map((p, i) => (
                <circle key={i} cx={p.cx} cy={p.cy} r="4" fill={color} opacity="0.8" />
            ))}
        </svg>
    );
};

const RegressionUseCases: React.FC = () => {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  return (
    <section className="space-y-8 relative">
       <div className="flex items-center gap-4">
             <div className="bg-purple-500 h-8 w-1"></div>
             <h3 className="text-2xl font-bold text-white">6. Business Applications</h3>
        </div>
        
        <p className="text-brand-gray">
            Regression isn't just a math trick; it's the engine behind prediction in almost every industry. 
            Click a card below to see how different sectors use it.
        </p>

        {/* Grid of Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {CASES.map((c) => (
                <button 
                    key={c.id}
                    onClick={() => setSelectedCase(c)}
                    className="bg-brand-gray-dark p-6 rounded-xl border border-brand-gray-dark hover:border-brand-blue hover:-translate-y-1 transition-all duration-300 text-center group shadow-lg"
                >
                    <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{c.icon}</div>
                    <h4 className="font-bold text-white text-sm leading-tight">{c.title}</h4>
                </button>
            ))}
        </div>

        {/* Modal Popup */}
        {selectedCase && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                {/* Backdrop */}
                <div 
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
                    onClick={() => setSelectedCase(null)}
                ></div>

                {/* Modal Content */}
                <div className="bg-brand-gray-darker border border-gray-600 rounded-2xl shadow-2xl w-full max-w-2xl relative z-10 animate-scale-in overflow-hidden flex flex-col max-h-[90vh]">
                    
                    {/* Header */}
                    <div className="bg-brand-gray-dark p-6 border-b border-gray-700 flex justify-between items-start">
                        <div className="flex items-center gap-4">
                            <div className="text-4xl bg-brand-gray-darker p-3 rounded-lg border border-gray-600 shadow-inner">
                                {selectedCase.icon}
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-white">{selectedCase.title}</h3>
                                <span className="text-xs text-brand-blue-light font-mono uppercase tracking-widest">Case Study</span>
                            </div>
                        </div>
                        <button 
                            onClick={() => setSelectedCase(null)}
                            className="text-gray-400 hover:text-white transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Body */}
                    <div className="p-6 overflow-y-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                            <div>
                                <h5 className="text-red-400 font-bold mb-2 uppercase text-xs tracking-widest">The Problem</h5>
                                <p className="text-sm text-gray-300 mb-6 leading-relaxed">
                                    {selectedCase.problem}
                                </p>

                                <h5 className="text-green-400 font-bold mb-2 uppercase text-xs tracking-widest">The Solution</h5>
                                <p className="text-sm text-gray-300 leading-relaxed">
                                    {selectedCase.solution}
                                </p>
                            </div>
                            
                            {/* Visual Graph Area */}
                            <div className="h-48 md:h-auto">
                                <CaseGraph type={selectedCase.graphType} color="#3b82f6" />
                                <p className="text-center text-xs text-gray-500 mt-2 italic">Conceptual Visualization of Relationship</p>
                            </div>
                        </div>

                        {/* Variables Section */}
                        <div className="bg-black/20 rounded-lg p-4 border border-gray-700/50">
                            <h5 className="text-brand-gray font-bold mb-3 text-xs uppercase tracking-widest text-center">Data Structure</h5>
                            <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-sm font-mono">
                                <div className="flex flex-col gap-2 w-full md:w-1/2">
                                    <span className="text-center text-gray-500 text-xs">Independent Variables (X)</span>
                                    {selectedCase.features.map(f => (
                                        <div key={f} className="bg-brand-gray-dark px-3 py-2 rounded text-center border border-gray-600 text-gray-300">
                                            {f}
                                        </div>
                                    ))}
                                </div>
                                <div className="text-2xl text-brand-blue font-bold">→</div>
                                <div className="flex flex-col gap-2 w-full md:w-1/3">
                                    <span className="text-center text-gray-500 text-xs">Dependent Variable (Y)</span>
                                    <div className="bg-brand-blue/20 px-3 py-2 rounded text-center border border-brand-blue text-brand-blue-light font-bold shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                                        {selectedCase.target}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-4 bg-brand-gray-dark border-t border-gray-700 flex justify-end">
                        <button 
                            onClick={() => setSelectedCase(null)}
                            className="bg-brand-blue hover:bg-brand-blue/80 text-white font-bold py-2 px-6 rounded transition-colors"
                        >
                            Close Case
                        </button>
                    </div>

                </div>
            </div>
        )}
    </section>
  );
};

export default RegressionUseCases;
