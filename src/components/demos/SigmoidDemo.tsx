
import React, { useState } from 'react';

const SigmoidDemo: React.FC = () => {
    const [beta0, setBeta0] = useState(0); // Intercept
    const [beta1, setBeta1] = useState(1); // Slope

    const width = 400;
    const height = 220;
    const padding = 30;

    // Domain x from -10 to 10
    const xScale = (x: number) => padding + ((x + 10) / 20) * (width - 2 * padding);
    // Range y from 0 to 1
    const yScale = (y: number) => height - padding - y * (height - 2 * padding);

    const sigmoid = (z: number) => 1 / (1 + Math.exp(-z));

    const generatePath = () => {
        let path = `M ${xScale(-10)} ${yScale(sigmoid(beta0 + beta1 * -10))}`;
        for (let x = -10; x <= 10; x += 0.5) {
            const z = beta0 + beta1 * x;
            const y = sigmoid(z);
            path += ` L ${xScale(x)} ${yScale(y)}`;
        }
        return path;
    };

    const getRelationshipText = () => {
        if (beta1 > 0) return { 
            type: "Positive Relationship", 
            desc: "As X increases, Probability goes UP.", 
            color: "text-green-400",
            icon: "↗"
        };
        if (beta1 < 0) return { 
            type: "Negative Relationship", 
            desc: "As X increases, Probability goes DOWN.", 
            color: "text-orange-400",
            icon: "↘"
        };
        return { type: "No Relationship", desc: "X has no effect on Probability.", color: "text-gray-400", icon: "→" };
    };

    const relInfo = getRelationshipText();

    return (
        <div className="bg-brand-gray-darker p-6 rounded-xl border border-brand-gray-dark shadow-lg">
            <h4 className="text-xl font-bold text-white mb-4">Interactive Sigmoid Function</h4>
            <div className="flex flex-col lg:flex-row gap-8 items-start">
                <div className="flex-1 w-full">
                    <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-2xl h-auto bg-brand-gray-dark rounded border border-gray-700">
                        {/* Grid lines */}
                        <line x1={padding} y1={yScale(0)} x2={width-padding} y2={yScale(0)} stroke="#4b5563" strokeWidth="1" />
                        <line x1={padding} y1={yScale(1)} x2={width-padding} y2={yScale(1)} stroke="#4b5563" strokeWidth="1" strokeDasharray="4" />
                        <line x1={padding} y1={yScale(0.5)} x2={width-padding} y2={yScale(0.5)} stroke="#9ca3af" strokeWidth="1" strokeDasharray="2" />
                        
                        {/* Axes */}
                        <line x1={xScale(0)} y1={padding} x2={xScale(0)} y2={height - padding} stroke="#6b7280" strokeWidth="1.5" />
                        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#6b7280" strokeWidth="1.5" />

                        {/* Sigmoid Curve */}
                        <path d={generatePath()} fill="none" stroke={beta1 >= 0 ? "#3b82f6" : "#f97316"} strokeWidth="3" />

                        {/* Labels */}
                        <text x={width - 20} y={yScale(0) - 10} fill="#9ca3af" fontSize="10" textAnchor="end">Linear Predictor (z)</text>
                        <text x={xScale(0) + 10} y={padding + 10} fill="#9ca3af" fontSize="10">Probability (P)</text>
                        <text x={padding - 5} y={yScale(1)} fill="#9ca3af" fontSize="9" textAnchor="end" dominantBaseline="middle">1.0</text>
                        <text x={padding - 5} y={yScale(0.5)} fill="#9ca3af" fontSize="9" textAnchor="end" dominantBaseline="middle">0.5</text>
                        <text x={padding - 5} y={yScale(0)} fill="#9ca3af" fontSize="9" textAnchor="end" dominantBaseline="middle">0.0</text>
                    </svg>
                </div>
                <div className="w-full lg:w-64 space-y-6">
                    <div className={`bg-brand-gray-dark p-3 rounded text-xs font-mono border border-gray-600 transition-colors duration-300`}>
                        <div className={`font-bold ${relInfo.color} mb-1 flex justify-between`}>
                            {relInfo.type} <span>{relInfo.icon}</span>
                        </div>
                        <div className="text-gray-300">{relInfo.desc}</div>
                    </div>
                    
                    <div className="bg-brand-gray-dark p-3 rounded text-xs font-mono text-gray-400">
                        P(Y=1) = 1 / (1 + e<sup>-({beta0.toFixed(1)} + {beta1.toFixed(1)}X)</sup>)
                    </div>
                    
                    <div>
                        <div className="flex justify-between items-center mb-2">
                             <label className="text-sm font-bold text-white">Beta 1 (Slope)</label>
                             <span className={`font-mono font-bold ${relInfo.color}`}>{beta1}</span>
                        </div>
                        <input 
                            type="range" min="-5" max="5" step="0.5" 
                            value={beta1} onChange={(e) => setBeta1(parseFloat(e.target.value))}
                            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-brand-blue"
                        />
                        <p className="text-xs text-gray-400 mt-1">
                            {beta1 > 0 ? "Positive: Curve goes UP" : beta1 < 0 ? "Negative: Curve goes DOWN" : "Zero: Flat Line"}
                        </p>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-white mb-2">Beta 0 (Intercept): {beta0}</label>
                        <input 
                            type="range" min="-5" max="5" step="0.5" 
                            value={beta0} onChange={(e) => setBeta0(parseFloat(e.target.value))}
                            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-brand-blue"
                        />
                        <p className="text-xs text-gray-400 mt-1">Shifts the curve left/right.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SigmoidDemo;
