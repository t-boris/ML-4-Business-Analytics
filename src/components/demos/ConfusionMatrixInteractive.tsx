
import React, { useState, useMemo } from 'react';

const ConfusionMatrixInteractive: React.FC = () => {
    const [threshold, setThreshold] = useState(0.5);

    // Simulation parameters
    const totalSamples = 1000;
    // Class 0 (Negative) distribution: Mean 0.3, SD 0.15
    // Class 1 (Positive) distribution: Mean 0.7, SD 0.15
    
    const calculateStats = useMemo(() => {
        // Approximate area under normal distribution curve (CDF)
        // This is a simplified simulation for visualization
        const normalCDF = (x: number, mean: number, std: number) => {
            const t = (x - mean) / std;
            // Simple sigmoid approximation of CDF for UI speed
            return 1 / (1 + Math.exp(-1.7 * t));
        };

        const propNeg = 0.5; // 50% of data is actually negative
        const propPos = 0.5; // 50% of data is actually positive

        // True Negatives: Proportion of Neg Dist that is BELOW threshold
        const tnRate = normalCDF(threshold, 0.3, 0.15); 
        // False Positives: Proportion of Neg Dist that is ABOVE threshold
        const fpRate = 1 - tnRate;

        // True Positives: Proportion of Pos Dist that is ABOVE threshold
        const tpRate = 1 - normalCDF(threshold, 0.7, 0.15);
        // False Negatives: Proportion of Pos Dist that is BELOW threshold
        const fnRate = 1 - tpRate;

        const TN = Math.round(tnRate * propNeg * totalSamples);
        const FP = Math.round(fpRate * propNeg * totalSamples);
        const TP = Math.round(tpRate * propPos * totalSamples);
        const FN = Math.round(fnRate * propPos * totalSamples);

        const Accuracy = (TP + TN) / totalSamples;
        const Precision = TP / (TP + FP) || 0;
        const Sensitivity = TP / (TP + FN) || 0; // Recall
        const Specificity = TN / (TN + FP) || 0;
        const NPV = TN / (TN + FN) || 0;

        return { TN, FP, TP, FN, Accuracy, Precision, Sensitivity, Specificity, NPV };
    }, [threshold]);

    const stats = calculateStats;

    return (
        <div className="bg-brand-gray-darker p-6 rounded-xl border border-brand-gray-dark shadow-lg">
            <h4 className="text-xl font-bold text-white mb-4">Interactive Confusion Matrix & Thresholds</h4>
            <p className="text-sm text-brand-gray mb-6">
                Drag the threshold line. If Probability &gt; Threshold, we predict <span className="text-green-400 font-bold">1 (High GPM)</span>. Otherwise <span className="text-blue-400 font-bold">0 (Low GPM)</span>.
            </p>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Visualizer */}
                <div className="flex-1">
                    <div className="relative h-48 bg-brand-gray-dark rounded-lg border border-gray-700 mb-2 overflow-hidden">
                        {/* Threshold Line */}
                        <div 
                            className="absolute top-0 bottom-0 w-1 bg-yellow-500 z-10 cursor-ew-resize hover:w-2 transition-all shadow-[0_0_10px_rgba(234,179,8,0.5)]"
                            style={{ left: `${threshold * 100}%` }}
                        >
                            <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-yellow-500 font-bold text-xs bg-gray-900 px-1 rounded">
                                {threshold.toFixed(2)}
                            </div>
                        </div>

                        {/* Distributions (Simulated via gradients/shapes) */}
                        <svg width="100%" height="100%" preserveAspectRatio="none">
                            {/* Class 0 Distribution */}
                            <path d="M0,192 Q150,20 300,192" fill="rgba(59, 130, 246, 0.3)" stroke="#3b82f6" strokeWidth="2" />
                            <text x="150" y="100" fill="#3b82f6" textAnchor="middle" fontSize="12" fontWeight="bold">Actual 0 (Low GPM)</text>
                            
                            {/* Class 1 Distribution */}
                            <path d="M200,192 Q350,20 500,192" transform="translate(100,0)" fill="rgba(34, 197, 94, 0.3)" stroke="#22c55e" strokeWidth="2" />
                             <text x="65%" y="100" fill="#22c55e" textAnchor="middle" fontSize="12" fontWeight="bold">Actual 1 (High GPM)</text>
                        </svg>
                        
                        <div className="absolute bottom-2 left-2 text-xs text-gray-500">Prob = 0.0</div>
                        <div className="absolute bottom-2 right-2 text-xs text-gray-500">Prob = 1.0</div>
                    </div>
                    
                    <input 
                        type="range" min="0.01" max="0.99" step="0.01"
                        value={threshold} onChange={(e) => setThreshold(parseFloat(e.target.value))}
                        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-yellow-500"
                    />
                </div>

                {/* Matrix & Metrics */}
                <div className="flex-1 space-y-6">
                    {/* Matrix */}
                    <div className="grid grid-cols-2 gap-1 text-center font-mono text-sm border-2 border-gray-700 rounded-lg overflow-hidden">
                         <div className="bg-brand-gray-dark p-2 border-b border-r border-gray-700">
                             <span className="block text-xs text-gray-500 uppercase">True Negative</span>
                             <span className="text-xl font-bold text-blue-400">{stats.TN}</span>
                         </div>
                         <div className="bg-brand-gray-dark p-2 border-b border-gray-700">
                             <span className="block text-xs text-gray-500 uppercase">False Positive</span>
                             <span className="text-xl font-bold text-red-400">{stats.FP}</span>
                         </div>
                         <div className="bg-brand-gray-dark p-2 border-r border-gray-700">
                             <span className="block text-xs text-gray-500 uppercase">False Negative</span>
                             <span className="text-xl font-bold text-red-400">{stats.FN}</span>
                         </div>
                         <div className="bg-brand-gray-dark p-2">
                             <span className="block text-xs text-gray-500 uppercase">True Positive</span>
                             <span className="text-xl font-bold text-green-400">{stats.TP}</span>
                         </div>
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-black/20 p-3 rounded">
                            <span className="text-xs text-gray-400 block">Accuracy</span>
                            <span className="text-lg font-bold text-white">{(stats.Accuracy * 100).toFixed(1)}%</span>
                        </div>
                        <div className="bg-black/20 p-3 rounded">
                            <span className="text-xs text-gray-400 block">Precision</span>
                            <span className="text-lg font-bold text-white">{(stats.Precision * 100).toFixed(1)}%</span>
                        </div>
                        <div className="bg-black/20 p-3 rounded">
                            <span className="text-xs text-gray-400 block">Sensitivity (Recall)</span>
                            <span className="text-lg font-bold text-white">{(stats.Sensitivity * 100).toFixed(1)}%</span>
                        </div>
                        <div className="bg-black/20 p-3 rounded">
                            <span className="text-xs text-gray-400 block">Specificity</span>
                            <span className="text-lg font-bold text-white">{(stats.Specificity * 100).toFixed(1)}%</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConfusionMatrixInteractive;
