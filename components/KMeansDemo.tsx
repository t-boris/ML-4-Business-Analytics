
import React, { useState, useEffect } from 'react';

interface Point {
    id: number;
    x: number;
    y: number;
    cluster: number | null; // null = unassigned
}

interface Centroid {
    id: number;
    x: number;
    y: number;
    color: string;
}

const WIDTH = 400;
const HEIGHT = 300;

const COLORS = [
    '#ef4444', // Red
    '#22c55e', // Green
    '#3b82f6', // Blue
    '#f59e0b', // Amber
    '#8b5cf6', // Purple
    '#ec4899', // Pink
];

const KMeansDemo: React.FC = () => {
    // Generate Random Data function
    const generateData = () => {
        // Randomize the centers of the 3 blobs
        const centers = Array.from({length: 3}).map(() => ({
            x: Math.random() * (WIDTH - 120) + 60,
            y: Math.random() * (HEIGHT - 120) + 60
        }));

        const newPoints: Point[] = [];
        let pid = 0;
        centers.forEach((c) => {
            // Add 20 points around each center
            for(let i=0; i<20; i++) {
                newPoints.push({
                    id: pid++,
                    x: Math.max(10, Math.min(WIDTH-10, c.x + (Math.random() * 90 - 45))),
                    y: Math.max(10, Math.min(HEIGHT-10, c.y + (Math.random() * 90 - 45))),
                    cluster: null
                });
            }
        });
        
        // Add a few pure noise points
        for(let i=0; i<5; i++) {
            newPoints.push({
                id: pid++,
                x: Math.random() * (WIDTH - 20) + 10,
                y: Math.random() * (HEIGHT - 20) + 10,
                cluster: null
            });
        }
        
        return newPoints;
    };

    const [points, setPoints] = useState<Point[]>([]);
    
    // Initialize data on mount
    useEffect(() => {
        setPoints(generateData());
    }, []);

    const [centroids, setCentroids] = useState<Centroid[]>([]);
    const [step, setStep] = useState<number>(0); // 0: Start, 1: Assign, 2: Update, 3: Converged
    const [iteration, setIteration] = useState(0);
    const [k, setK] = useState<number>(3);

    const randomizeData = () => {
        setPoints(generateData());
        setCentroids([]);
        setStep(0);
        setIteration(0);
    };

    // Initialize Centroids randomly
    const initialize = () => {
        const newCentroids = Array.from({ length: k }).map((_, i) => ({
            id: i,
            x: Math.random() * (WIDTH - 100) + 50,
            y: Math.random() * (HEIGHT - 100) + 50,
            color: COLORS[i % COLORS.length]
        }));
        setCentroids(newCentroids);
        setPoints(points.map(p => ({ ...p, cluster: null })));
        setStep(1);
        setIteration(0);
    };

    // Step 1: Assign Points to Nearest Centroid
    const assignPoints = () => {
        let changed = false;
        const newPoints = points.map(p => {
            let minDist = Infinity;
            let closestCentroid = -1;

            centroids.forEach(c => {
                const dist = Math.sqrt(Math.pow(p.x - c.x, 2) + Math.pow(p.y - c.y, 2));
                if (dist < minDist) {
                    minDist = dist;
                    closestCentroid = c.id;
                }
            });

            if (p.cluster !== closestCentroid) changed = true;
            return { ...p, cluster: closestCentroid };
        });

        setPoints(newPoints);
        setStep(changed ? 2 : 3); // Go to Update or Converged
    };

    // Step 2: Update Centroids to Mean of Assigned Points
    const updateCentroids = () => {
        const newCentroids = centroids.map(c => {
            const assignedPoints = points.filter(p => p.cluster === c.id);
            if (assignedPoints.length === 0) return c;

            const meanX = assignedPoints.reduce((sum, p) => sum + p.x, 0) / assignedPoints.length;
            const meanY = assignedPoints.reduce((sum, p) => sum + p.y, 0) / assignedPoints.length;
            return { ...c, x: meanX, y: meanY };
        });

        setCentroids(newCentroids);
        setStep(1); // Go back to Assign
        setIteration(prev => prev + 1);
    };

    const handleKChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setK(parseInt(e.target.value));
        setCentroids([]); // Reset current progress
        setStep(0);
        setIteration(0);
    };

    return (
        <div className="bg-brand-gray-darker p-6 rounded-xl border border-brand-gray-dark shadow-lg">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
                <div>
                    <h4 className="text-xl font-bold text-white">Interactive K-Means Visualizer</h4>
                </div>
                <button 
                    onClick={randomizeData}
                    className="bg-brand-gray-dark hover:bg-gray-600 text-xs text-brand-blue-light border border-brand-gray px-2 py-1 rounded transition-colors"
                    title="Generate new random points"
                >
                    🎲 New Data
                </button>
            </div>
            
            <div className="flex items-center gap-4 mb-4 bg-brand-gray-dark p-3 rounded-lg border border-gray-700">
                <label className="text-sm font-bold text-white whitespace-nowrap">Number of Clusters (k):</label>
                <input 
                    type="range" min="2" max="6" step="1" 
                    value={k} 
                    onChange={handleKChange}
                    className="w-32 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-brand-blue"
                />
                <span className="font-mono font-bold text-brand-blue-light text-lg">{k}</span>
            </div>

            <div className="relative mb-6 bg-brand-gray-dark rounded border border-gray-700 h-[300px]">
                <svg width="100%" height="100%" viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
                    {/* Points */}
                    {points.map(p => (
                        <circle 
                            key={p.id}
                            cx={p.x} cy={p.y} r="4"
                            fill={p.cluster !== null && p.cluster < COLORS.length ? COLORS[p.cluster] : '#6b7280'}
                            className="transition-all duration-300"
                        />
                    ))}
                    
                    {/* Centroids */}
                    {centroids.map(c => (
                        <g key={c.id} className="transition-all duration-500 ease-in-out" style={{ transform: `translate(${c.x}px, ${c.y}px)` }}>
                            <path d="M-6,-6 L6,6 M-6,6 L6,-6" stroke="white" strokeWidth="3" />
                            <path d="M-6,-6 L6,6 M-6,6 L6,-6" stroke={c.color} strokeWidth="2" />
                            <circle r="12" fill="none" stroke={c.color} strokeWidth="2" strokeDasharray="4" className="animate-spin-slow opacity-50"/>
                        </g>
                    ))}
                </svg>
                
                {step === 0 && (
                     <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm rounded">
                         <button onClick={initialize} className="bg-brand-blue hover:bg-brand-blue/80 text-white font-bold py-2 px-6 rounded shadow-lg animate-bounce">
                             Start Visualization (k={k})
                         </button>
                     </div>
                )}
                
                {step === 3 && (
                     <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                         <div className="bg-green-600/90 text-white font-bold py-4 px-8 rounded-xl shadow-2xl backdrop-blur animate-scale-in">
                             Converged!
                         </div>
                     </div>
                )}
                
                <div className="absolute top-2 right-2 bg-black/50 px-2 py-1 rounded text-xs font-mono text-white">
                    Iteration: {iteration}
                </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
                <button 
                    onClick={() => { initialize(); }}
                    className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded transition-colors text-sm"
                >
                    Reset
                </button>
                
                <button 
                    onClick={assignPoints}
                    disabled={step !== 1}
                    className={`font-bold py-2 px-4 rounded transition-colors text-sm ${step === 1 ? 'bg-blue-600 hover:bg-blue-700 text-white ring-2 ring-blue-400' : 'bg-gray-800 text-gray-500 cursor-not-allowed'}`}
                >
                    Step A: Assign
                </button>

                <button 
                    onClick={updateCentroids}
                    disabled={step !== 2}
                    className={`font-bold py-2 px-4 rounded transition-colors text-sm ${step === 2 ? 'bg-purple-600 hover:bg-purple-700 text-white ring-2 ring-purple-400' : 'bg-gray-800 text-gray-500 cursor-not-allowed'}`}
                >
                    Step B: Move
                </button>
            </div>
            
            <p className="mt-4 text-xs text-center text-gray-400">
                {step === 0 && `Click Start to define ${k} random initial centroids.`}
                {step === 1 && `Calculate distance from every dot to the ${k} X's. Color the dot based on the closest X.`}
                {step === 2 && "Calculate the average position (center of gravity) of all dots of the same color. Move the X there."}
                {step === 3 && "The X's stop moving because the assignments are stable. We found the clusters!"}
            </p>
        </div>
    );
};

export default KMeansDemo;
