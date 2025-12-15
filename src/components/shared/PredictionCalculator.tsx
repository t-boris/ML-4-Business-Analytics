
import React, { useState } from 'react';

const PredictionCalculator: React.FC = () => {
  // Coefficients based on PDF Page 8/6 (approximate/illustrative)
  const INTERCEPT = 5000;
  const COEFF_FUEL = 35000;
  const COEFF_JUICE = -15000; // Negative correlation mentioned in PDF
  const COEFF_COLD = 20000;

  const [fuel, setFuel] = useState(0.6);
  const [juice, setJuice] = useState(0.05);
  const [cold, setCold] = useState(0.1);

  const prediction = INTERCEPT + (fuel * COEFF_FUEL) + (juice * COEFF_JUICE) + (cold * COEFF_COLD);

  return (
    <div className="bg-brand-gray-darker p-6 rounded-xl shadow-lg border border-brand-gray-dark">
        <h4 className="text-lg font-bold text-white mb-4">Interactive Prediction: Multiple Linear Regression</h4>
        <p className="text-sm text-brand-gray mb-6">
            Using the "Manual Prediction" concept from the lecture, let's predict the Total Revenue for a store based on its previous year's performance in 3 categories.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
                <div className="bg-brand-gray-dark p-4 rounded-lg font-mono text-xs sm:text-sm text-brand-blue-light shadow-inner">
                    <span className="text-gray-400"># The Equation</span><br/>
                    Revenue = {INTERCEPT}<br/>
                    &nbsp;&nbsp;+ ({COEFF_FUEL} × Fuel_PY1)<br/>
                    &nbsp;&nbsp;+ ({COEFF_JUICE} × Juice_PY1)<br/>
                    &nbsp;&nbsp;+ ({COEFF_COLD} × Cold_PY1)
                </div>
                
                <div className="space-y-4">
                    <div>
                        <div className="flex justify-between mb-1">
                            <label className="text-sm text-brand-gray">Fuel_PY1 (Share of sales)</label>
                            <span className="text-sm font-mono text-white">{fuel.toFixed(2)}</span>
                        </div>
                        <input type="range" min="0" max="1" step="0.01" value={fuel} onChange={e => setFuel(parseFloat(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-brand-blue" />
                    </div>
                    <div>
                        <div className="flex justify-between mb-1">
                            <label className="text-sm text-brand-gray">Juice_PY1 (Share of sales)</label>
                            <span className="text-sm font-mono text-white">{juice.toFixed(2)}</span>
                        </div>
                        <input type="range" min="0" max="1" step="0.01" value={juice} onChange={e => setJuice(parseFloat(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500" />
                    </div>
                    <div>
                         <div className="flex justify-between mb-1">
                            <label className="text-sm text-brand-gray">ColdDispensed_PY1 (Share of sales)</label>
                            <span className="text-sm font-mono text-white">{cold.toFixed(2)}</span>
                        </div>
                        <input type="range" min="0" max="1" step="0.01" value={cold} onChange={e => setCold(parseFloat(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-green-500" />
                    </div>
                </div>
            </div>

            <div className="flex flex-col justify-center items-center bg-brand-gray-dark rounded-xl p-6 border border-brand-gray-dark/50 shadow-lg">
                <div className="text-brand-gray text-xs uppercase tracking-widest mb-2">Predicted Total Revenue</div>
                <div className="text-5xl font-bold text-green-400 font-mono mb-2">${prediction.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                <div className="w-full bg-brand-gray-darker h-px my-4"></div>
                <div className="text-xs text-brand-gray text-center max-w-xs space-y-2">
                    <p>
                        <span className="text-white font-bold">Insight:</span> Notice how increasing <strong>Juice</strong> actually <em>decreases</em> revenue? 
                    </p>
                    <p>
                        This simulates the <span className="text-red-400">Correlation Problem</span> mentioned in the lecture: Juice sales might be negatively correlated with Fuel sales, causing a counter-intuitive coefficient.
                    </p>
                </div>
            </div>
        </div>
    </div>
  );
};

export default PredictionCalculator;
