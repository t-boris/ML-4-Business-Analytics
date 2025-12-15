
import React, { useState, useMemo } from 'react';

// Non-linear data (Step-like function)
const DATA_POINTS = [
    { x: 0.5, y: 2 }, { x: 1.5, y: 2.2 }, { x: 2.5, y: 1.8 },
    { x: 3.5, y: 6 }, { x: 4.5, y: 6.5 }, { x: 5.5, y: 5.8 },
    { x: 6.5, y: 9 }, { x: 7.5, y: 9.2 }, { x: 8.5, y: 8.8 }, { x: 9.5, y: 9.5 }
];

const DecisionTreeDemo: React.FC = () => {
    const [splits, setSplits] = useState<number[]>([]);
    
    // Chart dimensions
    const width = 500;
    const height = 300;
    const padding = 40;

    const xScale = (val: number) => padding + (val / 10) * (width - 2 * padding);
    const yScale = (val: number) => height - padding - (val / 12) * (height - 2 * padding);
    
    // Calculate regions and averages based on splits
    const regions = useMemo(() => {
        const sortedSplits = [0, ...splits.sort((a, b) => a - b), 10];
        const calculatedRegions = [];
        
        for (let i = 0; i < sortedSplits.length - 1; i++) {
            const start = sortedSplits[i];
            const end = sortedSplits[i+1];
            
            // Find points in this region
            const pointsInRegion = DATA_POINTS.filter(p => p.x >= start && p.x < end);
            
            // Calculate mean Y
            const meanY = pointsInRegion.length > 0 
                ? pointsInRegion.reduce((sum, p) => sum + p.y, 0) / pointsInRegion.length 
                : 0; // fallback
                
            calculatedRegions.push({ start, end, meanY });
        }
        return calculatedRegions;
    }, [splits]);

    const handleChartClick = (e: React.MouseEvent<SVGSVGElement>) => {
        const svgRect = e.currentTarget.getBoundingClientRect();
        const clickX = e.clientX - svgRect.left;
        
        // Convert screen X to data X
        const dataX = ((clickX - padding) / (width - 2 * padding)) * 10;
        
        if (dataX > 0 && dataX < 10) {
            setSplits(prev => [...prev, dataX]);
        }
    };
    
    const resetSplits = () => setSplits([]);

    // Simplified Tree Visualization (just showing depth 1 logic conceptually)
    const TreeViz = () => (
        <div className="flex flex-col items-center mt-4 space-y-2">
            <div className="bg-brand-gray-dark border border-gray-500 p-2 rounded text-xs">Root: All Data</div>
            {splits.length > 0 && (
                <>
                    <div className="h-4 w-px bg-gray-500"></div>
                    <div className="flex gap-4 overflow-x-auto max-w-full pb-2">
                        {regions.map((r, i) => (
                            <div key={i} className="flex flex-col items-center min-w-[80px]">
                                <div className="text-[10px] text-brand-blue-light mb-1">{r.start.toFixed(1)} ≤ X &lt; {r.end.toFixed(1)}</div>
                                <div className="bg-green-900/50 border border-green-500 p-2 rounded text-xs text-center">
                                    Predict<br/><span className="font-bold">{r.meanY.toFixed(1)}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );

    return (
        <div className="bg-brand-gray-darker p-6 rounded-xl shadow-lg border border-brand-gray-dark">
             <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-white">Interactive Decision Tree Regression</h3>
                <div className="text-xs text-brand-gray">
                    Depth Control: <span className="font-bold text-white">Based on Splits</span>
                </div>
            </div>

             <div className="flex flex-col lg:flex-row gap-8">
                <div className="flex-1 relative group">
                    <div className="absolute top-2 right-2 bg-brand-gray-darkest/90 p-2 rounded text-xs text-white z-10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-gray-700">
                        Click on the chart area to cut the "ocean"
                    </div>
                     <svg 
                        width="100%" height="100%" 
                        viewBox={`0 0 ${width} ${height}`} 
                        className="bg-brand-gray-dark rounded border border-brand-gray-dark cursor-crosshair"
                        onClick={handleChartClick}
                    >
                         {/* Axes */}
                        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#9ca3af" strokeWidth="2" />
                        <line x1={padding} y1={height - padding} x2={padding} y2={padding} stroke="#9ca3af" strokeWidth="2" />

                        {/* Splits (Vertical Lines) */}
                        {splits.map((split, i) => (
                            <line 
                                key={`split-${i}`}
                                x1={xScale(split)} y1={padding}
                                x2={xScale(split)} y2={height - padding}
                                stroke="#f59e0b" strokeWidth="2" strokeDasharray="5"
                            />
                        ))}

                        {/* Predictions (Horizontal Lines for each region) */}
                        {regions.map((region, i) => (
                            <line 
                                key={`region-${i}`}
                                x1={xScale(region.start)} y1={yScale(region.meanY)}
                                x2={xScale(region.end)} y2={yScale(region.meanY)}
                                stroke="#10b981" strokeWidth="4"
                            />
                        ))}

                        {/* Data Points */}
                        {DATA_POINTS.map((point, i) => (
                            <circle key={i} cx={xScale(point.x)} cy={yScale(point.y)} r="5" fill="white" stroke="#374151" strokeWidth="2" />
                        ))}

                         <text x={width/2} y={height - 10} textAnchor="middle" fill="#9ca3af" fontSize="12">Independent Variable (X)</text>
                         <text x={10} y={height/2} textAnchor="middle" fill="#9ca3af" fontSize="12" transform={`rotate(-90, 10, ${height/2})`}>Dependent Variable (Y)</text>
                     </svg>
                </div>
                <div className="flex-1 flex flex-col">
                    <div className="bg-brand-gray-dark p-4 rounded-lg flex-grow">
                        <h4 className="font-bold text-white mb-2 text-sm">Tree Logic Visualization</h4>
                        <div className="bg-brand-gray-darker p-4 rounded h-full overflow-hidden">
                             <TreeViz />
                        </div>
                    </div>
                    
                    <div className="mt-4 space-y-4">
                        <div className="text-sm text-brand-gray">
                             Clicking the chart adds a "Leaf" node. The algorithm calculates the average value (Green Line) for that specific region.
                        </div>
                        <button 
                            onClick={resetSplits}
                            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition-colors"
                        >
                            Reset Tree
                        </button>
                    </div>
                </div>
             </div>
             <div className="mt-4 bg-blue-900/30 p-4 rounded-lg text-sm text-brand-gray-light border border-blue-500/30">
                <strong>Concept:</strong> A Decision Tree "cuts" the input space into boxes. In each box, it predicts the average value of the training data inside that box. This allows it to model non-linear "steps" or curves.
            </div>
        </div>
    );
};

export default DecisionTreeDemo;
