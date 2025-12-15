
import React, { useState, useMemo } from 'react';

// Simple synthetic data for the demo
const DATA_POINTS = [
  { x: 1, y: 2.5 }, { x: 2, y: 3.2 }, { x: 3, y: 4.8 }, 
  { x: 4, y: 5.1 }, { x: 5, y: 7.2 }, { x: 6, y: 7.8 },
  { x: 7, y: 9.1 }, { x: 8, y: 10.5 }
];

const LinearRegressionDemo: React.FC = () => {
  const [slope, setSlope] = useState(1);
  const [intercept, setIntercept] = useState(1);
  const [showResiduals, setShowResiduals] = useState(true);

  // Chart dimensions
  const width = 500;
  const height = 300;
  const padding = 40;

  // Scale functions
  const xScale = (val: number) => padding + (val / 10) * (width - 2 * padding);
  const yScale = (val: number) => height - padding - (val / 12) * (height - 2 * padding);

  const calculateError = useMemo(() => {
    return DATA_POINTS.reduce((acc, point) => {
      const predictedY = slope * point.x + intercept;
      return acc + Math.pow(predictedY - point.y, 2);
    }, 0);
  }, [slope, intercept]);

  const fitBestLine = () => {
     // Simple OLS formula calculation
     const n = DATA_POINTS.length;
     const sumX = DATA_POINTS.reduce((a, b) => a + b.x, 0);
     const sumY = DATA_POINTS.reduce((a, b) => a + b.y, 0);
     const sumXY = DATA_POINTS.reduce((a, b) => a + b.x * b.y, 0);
     const sumXX = DATA_POINTS.reduce((a, b) => a + b.x * b.x, 0);

     const bestSlope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
     const bestIntercept = (sumY - bestSlope * sumX) / n;
     
     setSlope(bestSlope);
     setIntercept(bestIntercept);
  };

  return (
    <div className="bg-brand-gray-darker p-6 rounded-xl shadow-lg border border-brand-gray-dark">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-white">Interactive Simple Linear Regression</h3>
        <div className="bg-brand-gray-dark px-3 py-1 rounded text-xs font-mono text-brand-blue-light">
          Model: y = mx + b
        </div>
      </div>
      
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1">
          <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} className="bg-brand-gray-dark rounded border border-brand-gray-dark">
             {/* Axes */}
             <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#9ca3af" strokeWidth="2" />
             <line x1={padding} y1={height - padding} x2={padding} y2={padding} stroke="#9ca3af" strokeWidth="2" />
             
             {/* Regression Line */}
             <line 
                x1={xScale(0)} 
                y1={yScale(intercept)} 
                x2={xScale(10)} 
                y2={yScale(slope * 10 + intercept)} 
                stroke="#0284c7" 
                strokeWidth="3" 
             />

             {/* Residuals */}
             {showResiduals && DATA_POINTS.map((point, i) => {
                 const predictedY = slope * point.x + intercept;
                 return (
                     <line 
                        key={`res-${i}`}
                        x1={xScale(point.x)}
                        y1={yScale(point.y)}
                        x2={xScale(point.x)}
                        y2={yScale(predictedY)}
                        stroke="#ef4444"
                        strokeWidth="1"
                        strokeDasharray="4"
                     />
                 );
             })}

             {/* Data Points */}
             {DATA_POINTS.map((point, i) => (
               <circle key={i} cx={xScale(point.x)} cy={yScale(point.y)} r="5" fill="white" stroke="#374151" strokeWidth="2" />
             ))}
             
             {/* Labels */}
             <text x={width/2} y={height - 10} textAnchor="middle" fill="#9ca3af" fontSize="12">Independent Variable (X)</text>
             <text x={10} y={height/2} textAnchor="middle" fill="#9ca3af" fontSize="12" transform={`rotate(-90, 10, ${height/2})`}>Dependent Variable (Y)</text>
          </svg>
        </div>

        <div className="flex-1 space-y-6">
            <div className="bg-brand-gray-dark p-4 rounded-lg">
                <p className="text-xs text-brand-gray uppercase tracking-widest mb-1">OLS Objective</p>
                <div className="flex items-baseline gap-2">
                    <span className="text-sm text-brand-gray">Minimize Sum of Squared Errors:</span>
                    <span className={`font-mono font-bold text-xl ${calculateError < 5 ? 'text-green-400' : 'text-red-400'}`}>
                        {calculateError.toFixed(2)}
                    </span>
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium mb-2">Slope (m): {slope.toFixed(2)}</label>
                <input 
                    type="range" min="0" max="2" step="0.05" 
                    value={slope} 
                    onChange={(e) => setSlope(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-2">Intercept (b): {intercept.toFixed(2)}</label>
                <input 
                    type="range" min="-2" max="5" step="0.1" 
                    value={intercept} 
                    onChange={(e) => setIntercept(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
                />
            </div>
            
            <div className="flex gap-4">
                <button 
                    onClick={fitBestLine}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded transition-colors"
                >
                    Auto-Fit Best Line
                </button>
                 <button 
                    onClick={() => setShowResiduals(!showResiduals)}
                    className="flex-1 bg-brand-gray-dark border border-gray-600 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded transition-colors"
                >
                    {showResiduals ? 'Hide' : 'Show'} Residuals
                </button>
            </div>
            
            <div className="bg-blue-900/30 p-4 rounded-lg text-sm text-brand-gray-light border border-blue-500/30">
                <strong>Ocean Analogy:</strong> The blue line is the "calm surface" (Trend). The red dashed lines are the "waves" (Residuals/Noise) that deviate from the trend. The goal is to make the waves as small as possible.
            </div>
        </div>
      </div>
    </div>
  );
};

export default LinearRegressionDemo;
