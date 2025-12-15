
import React, { useState, useRef, useEffect } from 'react';

interface Point {
    x: number;
    y: number;
    label: 0 | 1; // 0 = Blue, 1 = Green
}

const WIDTH = 800;
const HEIGHT = 400;

const generateRandomPoints = (count: number): Point[] => {
    return Array.from({ length: count }).map(() => ({
        x: Math.random() * WIDTH,
        y: Math.random() * HEIGHT,
        label: Math.random() > 0.5 ? 1 : 0
    }));
};

const KNNDemo: React.FC = () => {
    const [points] = useState<Point[]>(() => generateRandomPoints(50));
    const [k, setK] = useState(3);
    const [mousePos, setMousePos] = useState<{x: number, y: number} | null>(null);
    const svgRef = useRef<SVGSVGElement>(null);

    const getPrediction = () => {
        if (!mousePos) return null;

        // Calculate distances
        const distances = points.map(p => ({
            ...p,
            dist: Math.sqrt(Math.pow(p.x - mousePos.x, 2) + Math.pow(p.y - mousePos.y, 2))
        }));

        // Sort and take K
        const nearest = distances.sort((a, b) => a.dist - b.dist).slice(0, k);

        // Vote
        const votes = nearest.reduce((acc, p) => acc + p.label, 0);
        const prediction = votes > k / 2 ? 1 : 0;
        
        // Find radius of the K-th neighbor for visualization
        const radius = nearest[nearest.length - 1].dist;

        return { prediction, radius, nearest };
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (svgRef.current) {
            const rect = svgRef.current.getBoundingClientRect();
            // Calculate scaling factors in case the SVG is resized via CSS
            const scaleX = WIDTH / rect.width;
            const scaleY = HEIGHT / rect.height;

            setMousePos({
                x: (e.clientX - rect.left) * scaleX,
                y: (e.clientY - rect.top) * scaleY
            });
        }
    };

    const handleMouseLeave = () => setMousePos(null);

    const result = getPrediction();

    return (
        <div className="bg-brand-gray-darker p-6 rounded-xl border border-brand-gray-dark shadow-lg">
            <h4 className="text-xl font-bold text-white mb-4">Interactive KNN Visualizer</h4>
            
            {/* Chart Area - Full Width */}
            <div className="relative cursor-crosshair mb-8 w-full bg-brand-gray-dark rounded border border-gray-700 overflow-hidden group">
                 <svg 
                    ref={svgRef}
                    viewBox={`0 0 ${WIDTH} ${HEIGHT}`} 
                    className="w-full h-auto block"
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    preserveAspectRatio="xMidYMid meet"
                >
                    {/* Points */}
                    {points.map((p, i) => (
                        <circle 
                            key={i} 
                            cx={p.x} cy={p.y} r="6" 
                            fill={p.label === 1 ? '#22c55e' : '#3b82f6'} 
                            stroke="#1f2937" strokeWidth="2"
                        />
                    ))}

                    {/* Test Point (Mouse) */}
                    {mousePos && (
                        <>
                            {/* Range Circle */}
                            <circle 
                                cx={mousePos.x} cy={mousePos.y} r={result?.radius || 0}
                                fill="none" stroke="white" strokeWidth="1" strokeDasharray="4" opacity="0.5"
                            />
                            {/* The Mouse Point */}
                            <circle 
                                cx={mousePos.x} cy={mousePos.y} r="8" 
                                fill={result?.prediction === 1 ? '#22c55e' : '#3b82f6'} 
                                stroke="white" strokeWidth="2"
                            />
                        </>
                    )}
                </svg>
                
                {/* Overlay Instruction */}
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm p-2 rounded text-xs text-white pointer-events-none transition-opacity opacity-100 group-hover:opacity-0">
                    Move your mouse over the area to simulate a new data point
                </div>
            </div>

            {/* Controls & Explanation - Below Chart */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                    <div>
                        <div className="flex justify-between items-center mb-2">
                             <label className="block font-bold text-white">K (Neighbors)</label>
                             <span className="bg-brand-gray-dark px-3 py-1 rounded text-brand-blue-light font-mono font-bold">{k}</span>
                        </div>
                        <input 
                            type="range" min="1" max="21" step="2"
                            value={k} onChange={(e) => setK(parseInt(e.target.value))}
                            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
                        />
                        <div className="flex justify-between text-xs text-gray-500 mt-2">
                            <span>1 (Noisy)</span>
                            <span>21 (Smooth)</span>
                        </div>
                    </div>
                    
                    <div className="bg-yellow-900/20 p-4 rounded border border-yellow-700/50 text-sm text-yellow-200">
                        <strong>Analogy:</strong> "Tell me who your friends are, and I'll tell you who you are."
                    </div>
                </div>

                <div className="bg-brand-gray-dark p-4 rounded-lg border border-gray-600 flex flex-col justify-center">
                        <h5 className="font-bold text-white mb-4 text-xs uppercase tracking-widest text-center">Prediction Result</h5>
                         {result ? (
                             <div className="text-center space-y-4">
                                <div className={`text-5xl font-bold transition-colors duration-300 ${result.prediction === 1 ? 'text-green-400' : 'text-blue-400'}`}>
                                    {result.prediction === 1 ? 'Green Class' : 'Blue Class'}
                                </div>
                                <div className="text-sm text-gray-400">
                                    Why? The {k} nearest neighbors are:
                                </div>
                                <div className="flex justify-center gap-4 text-sm font-bold">
                                    <div className="px-3 py-1 rounded bg-green-900/50 text-green-400 border border-green-500/30">
                                        {result.nearest.filter(p => p.label === 1).length} Green
                                    </div>
                                    <div className="px-3 py-1 rounded bg-blue-900/50 text-blue-400 border border-blue-500/30">
                                        {result.nearest.filter(p => p.label === 0).length} Blue
                                    </div>
                                </div>
                             </div>
                         ) : (
                             <div className="text-center text-gray-500 italic py-4">
                                 Hover over the chart to classify a point...
                             </div>
                         )}
                </div>
            </div>
        </div>
    );
};

export default KNNDemo;
