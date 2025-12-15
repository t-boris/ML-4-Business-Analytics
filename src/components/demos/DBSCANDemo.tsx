
import React, { useState, useEffect, useCallback } from 'react';

const WIDTH = 400;
const HEIGHT = 300;

interface Point {
    x: number;
    y: number;
}

// Types for the Algorithm State
type PointStatus = 'UNVISITED' | 'VISITED' | 'NOISE' | 'CLUSTERED';
type PointType = 'CORE' | 'BORDER' | 'NOISE' | 'NONE';

interface AlgoState {
    pointStatus: {
        status: PointStatus;
        clusterId: number | null;
        type: PointType;
    }[];
    activePointIndex: number | null; // The point currently being scanned
    neighborIndices: number[]; // Neighbors of the active point (for visualization)
    mainIndex: number; // Iterator for the outer loop
    queue: number[]; // Iterator for the inner expansion loop
    currentClusterId: number;
    completed: boolean;
    phase: 'SEARCH' | 'EXPAND'; // Search = Outer loop, Expand = Inner queue
    message: string; // Short status
    description: string; // Detailed explanation of current step
}

const COLORS = [
    '#3b82f6', // Blue
    '#22c55e', // Green
    '#a855f7', // Purple
    '#f97316', // Orange
    '#ec4899', // Pink
    '#06b6d4', // Cyan
];

const DBSCANDemo: React.FC = () => {
    // -------------------------------------------------------------------------
    // 1. DATA GENERATION
    // -------------------------------------------------------------------------
    const generateData = (): Point[] => {
        const points: Point[] = [];
        
        // Cluster 1 (Dense)
        let cx = Math.random() * (WIDTH - 150) + 75;
        let cy = Math.random() * (HEIGHT - 150) + 75;
        for(let i=0; i<15; i++) {
            points.push({
                x: cx + (Math.random() - 0.5) * 60,
                y: cy + (Math.random() - 0.5) * 60
            });
        }
        
        // Cluster 2 (Dense)
        cx = Math.random() * (WIDTH - 150) + 75;
        cy = Math.random() * (HEIGHT - 150) + 75;
        for(let i=0; i<12; i++) {
            points.push({
                x: cx + (Math.random() - 0.5) * 50,
                y: cy + (Math.random() - 0.5) * 50
            });
        }

        // Random Noise
        for(let i=0; i<15; i++) {
            points.push({
                x: Math.random() * (WIDTH - 20) + 10,
                y: Math.random() * (HEIGHT - 20) + 10
            });
        }
        
        return points;
    };

    const [points, setPoints] = useState<Point[]>(generateData());
    const [epsilon, setEpsilon] = useState(35);
    const [minPts, setMinPts] = useState(3);
    const [speed, setSpeed] = useState(200); // Slower default speed for readability

    // -------------------------------------------------------------------------
    // 2. ALGORITHM STATE
    // -------------------------------------------------------------------------
    const getInitialAlgoState = (numPoints: number): AlgoState => ({
        pointStatus: Array(numPoints).fill(null).map(() => ({
            status: 'UNVISITED',
            clusterId: null,
            type: 'NONE'
        })),
        activePointIndex: null,
        neighborIndices: [],
        mainIndex: 0,
        queue: [],
        currentClusterId: 0,
        completed: false,
        phase: 'SEARCH',
        message: "Ready to Start",
        description: "Click 'Start Animation' or 'Step Forward'. The algorithm will pick unvisited points and check their density."
    });

    const [algoState, setAlgoState] = useState<AlgoState>(getInitialAlgoState(points.length));
    const [isPlaying, setIsPlaying] = useState(false);
    
    // Reset algorithm when points change
    useEffect(() => {
        resetAlgo();
    }, [points]);

    const resetAlgo = () => {
        setAlgoState(getInitialAlgoState(points.length));
        setIsPlaying(false);
    };

    const randomizeData = () => {
        setPoints(generateData());
    };

    // -------------------------------------------------------------------------
    // 3. CORE LOGIC (ONE STEP)
    // -------------------------------------------------------------------------
    const performStep = useCallback(() => {
        setAlgoState(prev => {
            if (prev.completed) return prev;

            const next = { ...prev };
            const { mainIndex, queue, pointStatus, currentClusterId, phase } = next;
            // Deep clone the array to avoid mutating original state objects
            const newPointStatus = pointStatus.map(p => ({ ...p }));

            // Helper to find neighbors
            const getNeighbors = (idx: number) => {
                const p = points[idx];
                return points.reduce((acc, other, i) => {
                    if (idx === i) return acc;
                    const dist = Math.sqrt(Math.pow(p.x - other.x, 2) + Math.pow(p.y - other.y, 2));
                    if (dist <= epsilon) acc.push(i);
                    return acc;
                }, [] as number[]);
            };

            // PHASE 1: SEARCH (Finding the next unvisited point)
            if (phase === 'SEARCH') {
                // If we've checked all points, we are done
                if (mainIndex >= points.length) {
                    return { 
                        ...next, 
                        completed: true, 
                        activePointIndex: null, 
                        neighborIndices: [],
                        message: "Algorithm Complete",
                        description: "All points have been visited and classified."
                    };
                }

                const pIdx = mainIndex;
                
                // If already visited (e.g., via expansion), skip to next
                if (newPointStatus[pIdx].status !== 'UNVISITED') {
                    return { ...next, mainIndex: mainIndex + 1, activePointIndex: null, neighborIndices: [] };
                }

                // Process Unvisited Point P
                newPointStatus[pIdx].status = 'VISITED';
                const neighbors = getNeighbors(pIdx);
                // Count self? Usually MinPts includes self. Let's assume standard density check includes self.
                // neighbors array excludes self, so count is length + 1.
                const density = neighbors.length + 1;

                // Check Density
                if (density < minPts) {
                    // MARK AS NOISE
                    newPointStatus[pIdx].type = 'NOISE';
                    newPointStatus[pIdx].status = 'NOISE';
                    
                    return {
                        ...next,
                        pointStatus: newPointStatus,
                        activePointIndex: pIdx,
                        neighborIndices: neighbors,
                        mainIndex: mainIndex + 1,
                        message: "Marked as Noise",
                        description: `Found only ${neighbors.length} neighbors within radius. This is less than MinPts (${minPts}), so it's treated as Noise (for now).`
                    };
                } else {
                    // START NEW CLUSTER
                    const newClusterId = currentClusterId + 1;
                    newPointStatus[pIdx].clusterId = newClusterId;
                    newPointStatus[pIdx].status = 'CLUSTERED';
                    newPointStatus[pIdx].type = 'CORE';

                    // Add neighbors to seed set (queue)
                    const nextQueue = [...neighbors];
                    
                    neighbors.forEach(nIdx => {
                        if (newPointStatus[nIdx].clusterId === null) {
                             newPointStatus[nIdx].clusterId = newClusterId;
                             newPointStatus[nIdx].status = 'CLUSTERED';
                             newPointStatus[nIdx].type = 'BORDER'; // Assume border initially
                        }
                        if (newPointStatus[nIdx].type === 'NOISE') {
                             newPointStatus[nIdx].type = 'BORDER'; // Was noise, now border
                             newPointStatus[nIdx].clusterId = newClusterId;
                             newPointStatus[nIdx].status = 'CLUSTERED';
                        }
                    });

                    return {
                        ...next,
                        pointStatus: newPointStatus,
                        activePointIndex: pIdx,
                        neighborIndices: neighbors,
                        currentClusterId: newClusterId,
                        queue: nextQueue,
                        phase: 'EXPAND',
                        mainIndex: mainIndex + 1,
                        message: `New Cluster ${newClusterId} Started`,
                        description: `Found ${neighbors.length} neighbors (>= MinPts). This is a CORE point. Neighbors added to queue for expansion.`
                    };
                }
            }

            // PHASE 2: EXPAND (Processing the Queue)
            if (phase === 'EXPAND') {
                if (queue.length === 0) {
                    return { 
                        ...next, 
                        phase: 'SEARCH', 
                        activePointIndex: null, 
                        neighborIndices: [],
                        message: "Cluster Complete",
                        description: "Queue empty. Returning to search for next unvisited point."
                    };
                }

                // Pop Q from Queue
                const qIdx = queue[0];
                const remainingQueue = queue.slice(1);

                const neighbors = getNeighbors(qIdx);
                const density = neighbors.length + 1;
                
                if (density >= minPts) {
                    // Q is a CORE point
                    newPointStatus[qIdx].type = 'CORE';

                    const newPointsToAdd: number[] = [];

                    neighbors.forEach(nIdx => {
                         const nStatus = newPointStatus[nIdx];
                         const isUnvisited = nStatus.status === 'UNVISITED';
                         const isNoise = nStatus.status === 'NOISE';

                         if (isUnvisited) {
                             newPointStatus[nIdx].status = 'CLUSTERED'; 
                             newPointStatus[nIdx].clusterId = currentClusterId;
                             newPointStatus[nIdx].type = 'BORDER';
                             
                             if (!remainingQueue.includes(nIdx) && !newPointsToAdd.includes(nIdx)) {
                                 newPointsToAdd.push(nIdx);
                             }
                         } else if (isNoise) {
                             newPointStatus[nIdx].status = 'CLUSTERED';
                             newPointStatus[nIdx].clusterId = currentClusterId;
                             newPointStatus[nIdx].type = 'BORDER';
                         }
                    });
                    
                    return {
                        ...next,
                        pointStatus: newPointStatus,
                        activePointIndex: qIdx,
                        neighborIndices: neighbors,
                        queue: [...remainingQueue, ...newPointsToAdd],
                        message: "Expanding Cluster (Core Found)",
                        description: `Neighbor has ${neighbors.length} neighbors. It's also a CORE point! Expanding cluster to its neighbors.`
                    };
                } else {
                    return {
                        ...next,
                        pointStatus: newPointStatus,
                        activePointIndex: qIdx,
                        neighborIndices: neighbors,
                        queue: remainingQueue,
                        message: "Checked Border Point",
                        description: `Neighbor has only ${neighbors.length} neighbors. It is a BORDER point. Stopping expansion here.`
                    };
                }
            }

            return next;
        });
    }, [points, epsilon, minPts]);

    // -------------------------------------------------------------------------
    // 4. ANIMATION LOOP
    // -------------------------------------------------------------------------
    useEffect(() => {
        let timer: any;
        if (isPlaying && !algoState.completed) {
            timer = setInterval(() => {
                performStep();
            }, speed);
        }
        return () => clearInterval(timer);
    }, [isPlaying, algoState.completed, performStep, speed]);


    // -------------------------------------------------------------------------
    // 5. RENDER HELPERS
    // -------------------------------------------------------------------------
    const getPointColor = (idx: number) => {
        const p = algoState.pointStatus[idx];
        if (p.status === 'UNVISITED') return '#4b5563'; // Gray-600
        if (p.type === 'NOISE') return '#ef4444'; // Red-500
        if (p.clusterId !== null) {
            return COLORS[(p.clusterId - 1) % COLORS.length];
        }
        return '#fff';
    };

    return (
        <div className="bg-brand-gray-darker p-6 rounded-xl border border-brand-gray-dark shadow-lg">
             <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-4">
                <div>
                    <h4 className="text-xl font-bold text-white mb-1">Interactive DBSCAN</h4>
                    <p className="text-xs text-brand-gray">
                        Density-Based Spatial Clustering of Applications with Noise
                    </p>
                </div>
                <div className="flex gap-2">
                    <button 
                        onClick={randomizeData}
                        className="bg-brand-gray-dark hover:bg-gray-700 text-xs text-white border border-gray-600 px-3 py-1 rounded transition-colors"
                    >
                        🎲 New Data
                    </button>
                     <button 
                        onClick={() => { resetAlgo(); }}
                        className="bg-brand-gray-dark hover:bg-gray-700 text-xs text-white border border-gray-600 px-3 py-1 rounded transition-colors"
                    >
                        ⏮ Reset
                    </button>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                {/* CANVAS AREA */}
                <div className="flex-1">
                    <div className="bg-brand-gray-dark rounded border border-gray-700 h-[320px] relative overflow-hidden mb-4">
                        <svg width="100%" height="100%" viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
                             
                             {/* Epsilon Circle */}
                             {algoState.activePointIndex !== null && (
                                 <circle 
                                    cx={points[algoState.activePointIndex].x} 
                                    cy={points[algoState.activePointIndex].y} 
                                    r={epsilon} 
                                    fill="rgba(59, 130, 246, 0.1)" 
                                    stroke="#3b82f6" 
                                    strokeWidth="1"
                                    strokeDasharray="4"
                                    className="animate-pulse"
                                 />
                             )}

                             {/* Neighbors Connections */}
                             {algoState.activePointIndex !== null && algoState.neighborIndices.map(nIdx => (
                                 <line 
                                    key={`line-${nIdx}`}
                                    x1={points[algoState.activePointIndex!].x}
                                    y1={points[algoState.activePointIndex!].y}
                                    x2={points[nIdx].x}
                                    y2={points[nIdx].y}
                                    stroke="rgba(255,255,255,0.4)"
                                    strokeWidth="1"
                                 />
                             ))}

                             {/* Points */}
                             {points.map((p, i) => {
                                 const status = algoState.pointStatus[i];
                                 const isCore = status.type === 'CORE';
                                 const isBorder = status.type === 'BORDER';
                                 const isNoise = status.type === 'NOISE';
                                 const isActive = algoState.activePointIndex === i;

                                 return (
                                     <g key={i}>
                                         {isActive && (
                                             <circle cx={p.x} cy={p.y} r={12} fill="none" stroke="white" strokeWidth="2" className="animate-ping opacity-75" />
                                         )}
                                         
                                         <circle 
                                            cx={p.x} cy={p.y} 
                                            r={isCore ? 6 : (isBorder ? 4 : 3)} 
                                            fill={getPointColor(i)}
                                            stroke={isActive ? 'white' : (isCore ? 'rgba(0,0,0,0.5)' : 'none')} 
                                            strokeWidth={isActive ? 2 : 1}
                                            opacity={status.status === 'UNVISITED' ? 0.3 : 1}
                                            className="transition-all duration-300"
                                         />
                                         
                                         {isCore && (
                                             <circle cx={p.x} cy={p.y} r={2} fill="rgba(255,255,255,0.5)" />
                                         )}

                                         {isNoise && (
                                             <line x1={p.x-3} y1={p.y-3} x2={p.x+3} y2={p.y+3} stroke="black" strokeWidth="1" />
                                         )}
                                     </g>
                                 );
                             })}
                        </svg>
                        
                        {/* Legend */}
                        <div className="absolute top-2 right-2 bg-black/60 p-2 rounded text-[10px] space-y-1 backdrop-blur-sm border border-gray-700 pointer-events-none">
                             <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-white border border-gray-500 opacity-50"></div> <span className="text-gray-300">Unvisited</span></div>
                             <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500 border border-black"></div> <span className="text-gray-300">Core</span></div>
                             <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500 scale-75"></div> <span className="text-gray-300">Border</span></div>
                             <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-500"></div> <span className="text-gray-300">Noise</span></div>
                        </div>
                    </div>

                    {/* Explanation Box */}
                    <div className="bg-brand-gray-dark border border-brand-gray-darker p-4 rounded-lg min-h-[100px] flex flex-col justify-center">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-bold text-brand-blue-light uppercase tracking-widest">{algoState.message}</span>
                            {algoState.phase === 'EXPAND' && <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>}
                        </div>
                        <p className="text-sm text-gray-300 leading-relaxed">
                            {algoState.description}
                        </p>
                    </div>
                </div>

                {/* CONTROLS */}
                <div className="w-full lg:w-64 space-y-6">
                    {/* Playback Controls */}
                    <div className="bg-brand-gray-dark p-4 rounded-lg border border-gray-700 flex flex-col gap-3">
                        <button 
                            onClick={() => setIsPlaying(!isPlaying)}
                            disabled={algoState.completed}
                            className={`w-full font-bold py-2 px-4 rounded transition-all ${
                                algoState.completed 
                                ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                                : isPlaying 
                                    ? 'bg-yellow-600 hover:bg-yellow-700 text-white' 
                                    : 'bg-green-600 hover:bg-green-700 text-white'
                            }`}
                        >
                            {algoState.completed ? 'Finished' : (isPlaying ? '❚❚ Pause' : '▶ Start Animation')}
                        </button>

                         <button 
                            onClick={() => { setIsPlaying(false); performStep(); }}
                            disabled={algoState.completed}
                            className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded transition-colors disabled:opacity-50"
                        >
                            Step Forward ⏭
                        </button>
                        
                        <div className="pt-2 border-t border-gray-600">
                             <div className="flex justify-between text-xs text-gray-400 mb-1">
                                <span>Slow</span>
                                <span>Fast</span>
                            </div>
                            <input 
                                type="range" min="10" max="1000" step="10"
                                value={1010 - speed} 
                                onChange={(e) => setSpeed(1010 - parseInt(e.target.value))}
                                className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                            />
                        </div>
                    </div>

                    {/* Parameters */}
                    <div className="space-y-4 opacity-90">
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                 <label className="text-xs font-bold text-white">Epsilon (Radius)</label>
                                 <span className="text-xs font-mono text-brand-blue-light">{epsilon}px</span>
                            </div>
                            <input 
                                type="range" min="15" max="60" step="1"
                                value={epsilon} 
                                onChange={(e) => { setEpsilon(parseInt(e.target.value)); resetAlgo(); }}
                                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-brand-blue"
                            />
                            <p className="text-[10px] text-gray-500 mt-1">
                                How far to look for neighbors?
                            </p>
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-1">
                                 <label className="text-xs font-bold text-white">MinPts (Density)</label>
                                 <span className="text-xs font-mono text-brand-blue-light">{minPts}</span>
                            </div>
                            <input 
                                type="range" min="2" max="6" step="1"
                                value={minPts} 
                                onChange={(e) => { setMinPts(parseInt(e.target.value)); resetAlgo(); }}
                                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-brand-blue"
                            />
                            <p className="text-[10px] text-gray-500 mt-1">
                                Min neighbors to form a Core point.
                            </p>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-2 text-center">
                        <div className="bg-brand-gray-dark p-2 rounded border border-gray-700">
                            <div className="text-xl font-bold text-white">{algoState.currentClusterId}</div>
                            <div className="text-[10px] text-gray-400 uppercase">Clusters</div>
                        </div>
                        <div className="bg-brand-gray-dark p-2 rounded border border-gray-700">
                            <div className="text-xl font-bold text-red-400">
                                {algoState.pointStatus.filter(p => p.type === 'NOISE').length}
                            </div>
                            <div className="text-[10px] text-gray-400 uppercase">Noise Pts</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DBSCANDemo;
        