
import React from 'react';
import { REGRESSION_CONCEPTS } from '../constants';
import ConceptCard from './ConceptCard';
import LinearRegressionDemo from './LinearRegressionDemo';
import DecisionTreeDemo from './DecisionTreeDemo';
import PredictionCalculator from './PredictionCalculator';
import RegressionUseCases from './RegressionUseCases';

const DefinitionCard = ({ term, def, fullWidth = false }: { term: string, def: string, fullWidth?: boolean }) => (
    <div className={`bg-brand-gray-darker p-4 rounded border border-gray-700 ${fullWidth ? 'md:col-span-2' : ''} hover:border-brand-blue/50 transition-colors`}>
        <strong className="text-brand-blue-light block mb-1 text-sm">{term}</strong>
        <p className="text-xs text-brand-gray leading-relaxed">{def}</p>
    </div>
);

const CodeBlock = ({ title, code, description }: { title: string, code: string, description?: string }) => (
    <div className="bg-brand-gray-darker rounded-lg border border-brand-gray-dark overflow-hidden flex flex-col my-4 shadow-lg">
        <div className="bg-brand-gray-dark px-4 py-2 text-xs font-bold text-gray-300 border-b border-gray-700 flex justify-between items-center">
            <span>{title}</span>
            <span className="text-gray-500 font-mono">python</span>
        </div>
        <div className="p-4 overflow-x-auto bg-[#1e1e1e]">
             <pre className="text-sm font-mono text-green-300 whitespace-pre leading-relaxed">{code}</pre>
        </div>
        {description && (
            <div className="p-3 bg-brand-gray-dark border-t border-gray-700 text-xs text-brand-gray italic">
                {description}
            </div>
        )}
    </div>
);

const Module2: React.FC = () => {
  return (
    <div className="space-y-20 animate-fade-in pb-20">
        {/* HEADER SECTION */}
        <section className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-6">Module 2: Regression Algorithms</h2>
            <p className="text-xl text-brand-gray mb-8 leading-relaxed">
                Regression is a type of <strong>Supervised Learning</strong> where the goal is to predict a continuous numerical value.
                From predicting stock prices to estimating quarterly revenue, regression helps businesses answer: <em>"What will happen next?"</em>
            </p>
        </section>

        {/* SECTION 1: CONCEPTS */}
        <section>
          <div className="flex items-center gap-4 mb-6">
             <div className="bg-brand-blue h-8 w-1"></div>
             <h3 className="text-2xl font-semibold text-white">1. Core Concepts & The TECA Dataset</h3>
          </div>
          
          <div className="bg-brand-gray-dark p-6 rounded-xl mb-8 border border-brand-gray shadow-lg">
             <h4 className="text-lg font-bold text-white mb-2">The TECA Case Study</h4>
             <p className="text-brand-gray mb-4">
                 Throughout this module, we use the <strong>TECA Dataset</strong>: a real-world collection of ~150 convenience stores. 
                 The goal is to predict <span className="text-green-400 font-mono">Total Revenue</span> (Dependent Variable) based on store features.
             </p>
             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                 <div className="bg-brand-gray-darker p-3 rounded border border-brand-gray-dark">
                     <span className="block text-brand-blue-light font-bold">Target (DV)</span>
                     Total Revenue ($)
                 </div>
                 <div className="bg-brand-gray-darker p-3 rounded border border-brand-gray-dark">
                     <span className="block text-brand-blue-light font-bold">Feature (IV)</span>
                     Fuel Sales (PY1)
                 </div>
                 <div className="bg-brand-gray-darker p-3 rounded border border-brand-gray-dark">
                     <span className="block text-brand-blue-light font-bold">Feature (IV)</span>
                     Juice/Tonics (PY1)
                 </div>
                 <div className="bg-brand-gray-darker p-3 rounded border border-brand-gray-dark">
                     <span className="block text-brand-blue-light font-bold">Feature (IV)</span>
                     Location (Lat/Long)
                 </div>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {REGRESSION_CONCEPTS.map(concept => <ConceptCard key={concept.term} concept={concept} />)}
          </div>
        </section>

        {/* SECTION 2: LINEAR REGRESSION */}
        <section className="space-y-8">
            <div className="flex items-center gap-4">
                 <div className="bg-brand-blue h-8 w-1"></div>
                 <h3 className="text-2xl font-bold text-white">2. Simple Linear Regression</h3>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                 <div className="prose prose-invert text-brand-gray">
                     <p className="text-lg">
                         <strong>Linear Regression</strong> attempts to draw a straight line through data points to minimize the error between predictions and actual values.
                     </p>
                     <p>
                         It assumes the relationship follows the formula:
                     </p>
                     <div className="bg-brand-gray-darker p-4 rounded-lg font-mono text-center my-4 text-white border border-brand-gray-dark">
                         y = mX + b
                     </div>
                     <ul className="space-y-2">
                         <li><strong className="text-white">m (Slope):</strong> How much Y changes when X increases by 1.</li>
                         <li><strong className="text-white">b (Intercept):</strong> The value of Y when X is 0.</li>
                         <li><strong className="text-white">Objective:</strong> Minimize the Sum of Squared Errors (Ordinary Least Squares).</li>
                     </ul>
                 </div>
                 <LinearRegressionDemo />
            </div>

            {/* PYTHON BLOCK: SIMPLE REGRESSION */}
            <div className="mt-8 border-l-4 border-yellow-500 pl-6">
                <h4 className="text-xl font-bold text-white mb-2">🐍 Python Implementation: Simple Regression</h4>
                <p className="text-brand-gray mb-4">We use <code className="text-yellow-400">statsmodels</code> to run regression and get detailed statistical output.</p>
                <CodeBlock 
                    title="Simple Linear Regression" 
                    code={`import statsmodels.formula.api as smf

# Formula: "DV ~ IV"
# We want to predict total_revenue based on ONE variable (fuel_PY1)
model = smf.ols(formula="total_revenue ~ fuel_PY1", data=df).fit()

# Print the statistical summary
print(model.summary())`}
                    description="This corresponds to the 'Simple Regression' slide where we just look at Fuel Sales."
                />
            </div>

            {/* STATISTICAL EXPLANATION SECTION */}
            <div className="bg-brand-gray-dark p-6 sm:p-8 rounded-xl border border-brand-gray-dark shadow-xl mt-8">
                <h4 className="text-xl font-bold text-white mb-2">Interpreting Model Output (Inference)</h4>
                <p className="text-brand-gray mb-6 text-sm">
                   When you run the Python code above, you get a table like this. 
                   Understanding these numbers is crucial for <strong>Inference</strong>—understanding <em>why</em> something happens.
                </p>
                
                <div className="flex flex-col xl:flex-row gap-8">
                    {/* Fake Table */}
                    <div className="flex-1">
                        <div className="font-mono text-xs sm:text-sm overflow-x-auto bg-brand-gray-darker p-4 rounded border border-gray-700 shadow-inner">
                            <div className="text-gray-500 mb-2 border-b border-gray-700 pb-2">OLS Regression Results</div>
                            <div className="grid grid-cols-5 gap-4 min-w-[500px] mb-2 font-bold text-brand-blue-light">
                                <div></div>
                                <div>coef</div>
                                <div>std err</div>
                                <div>t</div>
                                <div>P&gt;|t|</div>
                            </div>
                            {/* Row 1 */}
                            <div className="grid grid-cols-5 gap-4 min-w-[500px] mb-2 p-1 border-b border-gray-700/50">
                                <div className="font-bold text-white">Intercept</div>
                                <div className="text-green-400">-11510.00</div>
                                <div className="text-gray-400">540.12</div>
                                <div className="text-gray-400">-21.31</div>
                                <div className="text-green-400">0.000</div>
                            </div>
                            {/* Row 2 */}
                            <div className="grid grid-cols-5 gap-4 min-w-[500px] p-1">
                                <div className="font-bold text-white">Fuel_PY1</div>
                                <div className="text-green-400">35096.15</div>
                                <div className="text-gray-400">1205.50</div>
                                <div className="text-gray-400">29.11</div>
                                <div className="text-green-400">0.000</div>
                            </div>
                            
                            <div className="mt-4 pt-4 border-t border-gray-700 grid grid-cols-2 gap-4">
                                <div><span className="text-brand-blue-light">R-squared:</span> <span className="text-white">0.401</span></div>
                                <div><span className="text-brand-blue-light">Prob (F-statistic):</span> <span className="text-white">1.24e-12</span></div>
                            </div>
                        </div>
                         <p className="text-xs text-brand-gray mt-2 italic">
                            * Simulates output from the lecture's Fuel vs. Revenue example.
                        </p>
                    </div>

                    {/* Explanations */}
                    <div className="flex-1 flex flex-col gap-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <DefinitionCard 
                                term="coef (Coefficient)" 
                                def="The 'Weight'. It shows the direction and strength. Here, for every 1 unit increase in Fuel score, Revenue increases by ~$35,096." 
                            />
                            <DefinitionCard 
                                term="std err (Standard Error)" 
                                def="The 'Uncertainty'. It measures the variation in the coefficient if we took different samples. Lower is better." 
                            />
                             <DefinitionCard 
                                term="t (t-statistic)" 
                                def="Calculated as Coef / Std Err. It tells us how far the coefficient is from zero in terms of standard errors. Higher absolute value (>2) usually means it matters." 
                            />
                             <DefinitionCard 
                                term="P>|t| (p-value)" 
                                def="The probability that this relationship is just random luck. A low p-value (< 0.05) is the goal." 
                            />
                        </div>
                        <DefinitionCard 
                             term="R-squared (R²)"
                             def="Goodness of Fit. It represents the % of the variance in Revenue that is explained by the model. 0.40 means we explain 40% of the difference between stores."
                             fullWidth
                        />
                    </div>
                </div>

                {/* Adjusted R-squared Section */}
                <div className="mt-8 bg-brand-gray-darker p-6 rounded-xl border border-gray-700">
                    <h5 className="font-bold text-xl text-white mb-4">The Trap of R-squared (vs. Adjusted R²)</h5>
                    <div className="flex flex-col md:flex-row gap-8">
                        <div className="flex-1">
                            <p className="text-brand-gray mb-4 text-sm">
                                <strong>Standard R²</strong> has a flaw: it <em>always</em> increases (or stays the same) when you add more variables, even if they are useless (like "Day of Week" or "Manager's Name").
                            </p>
                            <p className="text-brand-gray mb-4 text-sm">
                                <strong>Adjusted R²</strong> fixes this by <strong>penalizing</strong> the model for adding variables that don't improve predictions enough to justify the complexity.
                            </p>
                            <div className="bg-red-900/20 border border-red-500/30 p-3 rounded text-xs text-red-200">
                                <strong>Rule of Thumb:</strong> Always look at Adjusted R² when comparing models with different numbers of variables (Multiple Regression).
                            </div>
                        </div>
                        <div className="flex-1 bg-black/20 p-4 rounded-lg">
                            <p className="text-xs font-bold text-gray-400 uppercase mb-3">TECA Example: Adding Variables</p>
                            <div className="space-y-3 font-mono text-sm">
                                <div className="flex justify-between items-center p-2 bg-brand-gray-dark rounded border border-gray-600">
                                    <span>1. Fuel Only</span>
                                    <span className="text-yellow-400">Adj R² = 0.398</span>
                                </div>
                                <div className="flex justify-between items-center p-2 bg-brand-gray-dark rounded border border-gray-600">
                                    <span>2. + Juice/Tonics</span>
                                    <span className="text-green-400">Adj R² = 0.419 ↗ (Keep it!)</span>
                                </div>
                                <div className="flex justify-between items-center p-2 bg-brand-gray-dark rounded border border-gray-600 relative overflow-hidden">
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500"></div>
                                    <span>3. + Lottery</span>
                                    <span className="text-red-300">Adj R² = 0.418 ↘ (Drop it!)</span>
                                </div>
                                 <div className="flex justify-between items-center p-2 bg-brand-gray-dark rounded border border-gray-600">
                                    <span>4. + Cold Dispensed</span>
                                    <span className="text-green-400">Adj R² = 0.422 ↗ (Keep it!)</span>
                                </div>
                            </div>
                            <p className="text-xs text-gray-500 mt-2 italic">
                                Notice how adding "Lottery" made the model worse (Adj R² dropped), even though normal R² would have stayed flat or slightly increased.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Statistical Significance Deep Dive */}
                <div className="mt-8 bg-blue-900/20 border border-blue-500/30 p-6 rounded-lg relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <span className="text-9xl font-serif font-bold text-blue-300">!</span>
                    </div>
                    <h5 className="font-bold text-xl text-blue-300 mb-2">What does "Statistically Significant" actually mean?</h5>
                    <p className="text-brand-gray mb-3">
                        In business contexts, significance answers the question: <strong>"Can I trust this result, or was it just a coincidence?"</strong>
                    </p>
                    <div className="flex flex-col md:flex-row gap-6 mt-4">
                        <div className="flex-1">
                            <span className="text-xs uppercase tracking-widest text-green-400 font-bold block mb-1">p &lt; 0.05 (Significant)</span>
                            <p className="text-sm text-gray-300">
                                We are at least 95% confident that the relationship is <strong>real</strong>. For example, if "Fuel Sales" has a low p-value, we can confidently say that higher fuel sales <em>actually</em> relate to higher revenue across all stores.
                            </p>
                        </div>
                        <div className="flex-1">
                             <span className="text-xs uppercase tracking-widest text-red-400 font-bold block mb-1">p &gt; 0.05 (Not Significant)</span>
                            <p className="text-sm text-gray-300">
                                The result could easily happen by chance (random noise). You <strong>should not</strong> use this variable to make business decisions, because the pattern might disappear next month.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* SECTION 3: MULTIPLE REGRESSION */}
        <section className="space-y-8">
            <div className="flex items-center gap-4">
                 <div className="bg-brand-blue h-8 w-1"></div>
                 <h3 className="text-2xl font-bold text-white">3. Multiple Regression</h3>
            </div>

             <div className="bg-brand-gray-dark p-6 rounded-xl border border-brand-gray-dark">
                 <h4 className="text-lg font-bold text-white mb-2">From Simple to Multiple</h4>
                 <p className="text-brand-gray">
                     In the real world, revenue depends on many factors, not just one. 
                     <strong>Multiple Regression</strong> expands the formula to include multiple Independent Variables (X1, X2, X3...):
                 </p>
                 <div className="bg-brand-gray-darker p-4 rounded-lg font-mono text-center my-4 text-brand-blue-light overflow-x-auto">
                      y = β₀ + (β₁ · Fuel) + (β₂ · Juice) + (β₃ · Location) ...
                 </div>
                 <p className="text-brand-gray text-sm">
                     Here, the coefficients (β) represent the <em>unique contribution</em> of each variable, holding all others constant.
                 </p>
            </div>

            {/* PYTHON BLOCK: MULTIPLE REGRESSION */}
            <div className="border-l-4 border-yellow-500 pl-6">
                <h4 className="text-xl font-bold text-white mb-2">🐍 Python Implementation: Multiple Regression</h4>
                <p className="text-brand-gray mb-4">
                    To add more variables, we simply extend the formula string with <code className="text-yellow-400">+</code> signs.
                </p>
                <CodeBlock 
                    title="Multiple Linear Regression (StatsModels)" 
                    code={`import statsmodels.formula.api as smf

# Formula: "DV ~ IV1 + IV2 + IV3"
# We include Fuel, Juice/Tonics, and Cold Dispensed beverages
model = smf.ols(
    formula="total_revenue ~ fuel_PY1 + juice_PY1 + cold_dispensed_PY1", 
    data=df
).fit()

print(model.summary())`}
                    description="The model will calculate separate coefficients for Fuel, Juice, and Cold drinks automatically."
                />
            </div>
        </section>

         {/* SECTION 4: PREDICTION */}
        <section className="space-y-8">
            <div className="flex items-center gap-4">
                 <div className="bg-brand-blue h-8 w-1"></div>
                 <h3 className="text-2xl font-bold text-white">4. Prediction with Linear Models</h3>
            </div>
             <div className="bg-brand-gray-dark p-6 rounded-xl border border-brand-gray-dark">
                 <p className="text-brand-gray mb-4">
                     Once the model is trained, it becomes a simple <strong>Mathematical Equation</strong>. 
                     To predict the future, we just plug in the new numbers.
                 </p>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div>
                         <h5 className="font-bold text-white mb-2">Step 1: Get the Equation</h5>
                         <p className="text-xs text-brand-gray mb-2">From training, we found:</p>
                         <ul className="text-xs font-mono text-green-300 space-y-1">
                             <li>Intercept = 5000</li>
                             <li>β Fuel = 35000</li>
                             <li>β Juice = -15000</li>
                         </ul>
                     </div>
                     <div>
                         <h5 className="font-bold text-white mb-2">Step 2: Plug & Play</h5>
                         <p className="text-xs text-brand-gray mb-2">For a new store with Fuel=0.6, Juice=0.03:</p>
                         <div className="text-xs font-mono text-white bg-black/30 p-2 rounded">
                             y = 5000 + (35000 * 0.6) + (-15000 * 0.03)<br/>
                             y = 25,550
                         </div>
                     </div>
                 </div>
            </div>

            <PredictionCalculator />

             {/* PYTHON BLOCK: PREDICTION (SKLEARN) */}
             <div className="border-l-4 border-yellow-500 pl-6">
                <h4 className="text-xl font-bold text-white mb-2">🐍 Python Implementation: Prediction (Scikit-Learn)</h4>
                <p className="text-brand-gray mb-4">
                    While <code className="text-yellow-400">statsmodels</code> is great for analysis (inference), we typically use <code className="text-yellow-400">scikit-learn</code> for efficient prediction pipelines.
                </p>
                <CodeBlock 
                    title="Prediction with Scikit-Learn" 
                    code={`from sklearn.linear_model import LinearRegression

# 1. Initialize & Train
lr = LinearRegression()
lr.fit(X_train, y_train)

# 2. Prepare New Data 
# Example: A new store with Fuel=0.6, Juice=0.05, Cold=0.1
new_store_data = [[0.6, 0.05, 0.1]] 

# 3. Predict
prediction = lr.predict(new_store_data)

print(f"Predicted Revenue: \${prediction[0]:.2f}")`}
                    description="The .predict() method takes a list of rows (lists) and returns the predicted values instantly."
                />
            </div>
        </section>

        {/* SECTION 5: NON-LINEAR MODELS & DECISION TREES */}
        <section className="space-y-8">
             <div className="flex items-center gap-4">
                 <div className="bg-green-500 h-8 w-1"></div>
                 <h3 className="text-2xl font-bold text-white">5. Non-Linear Models</h3>
            </div>

            {/* NEW SUBSECTION: TYPES OF NON-LINEAR MODELS */}
            <div className="bg-brand-gray-dark p-6 rounded-xl border border-brand-gray-dark shadow-lg">
                <h4 className="text-xl font-bold text-white mb-4">When Linear Models Fail</h4>
                <div className="prose prose-invert text-brand-gray mb-6">
                    <p>
                        Linear models are powerful but rigid. They assume a straight-line relationship (e.g., "More fuel = More revenue"). 
                        However, real-world data is often messy, curved, or stepped. If the "Ocean" has sudden drops or cliffs, a straight line (the horizon) is a bad map.
                    </p>
                </div>
                
                <h5 className="font-bold text-white mb-3 text-lg">Types of Non-Linear Functions</h5>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-brand-gray-darker p-4 rounded border border-gray-700">
                        <span className="text-brand-blue-light font-bold block mb-1">Polynomials</span>
                        <p className="text-xs text-gray-400">Curves (x²) or wiggles (x³). Useful for physical laws but can be hard to interpret in business.</p>
                    </div>
                    <div className="bg-brand-gray-darker p-4 rounded border border-gray-700">
                        <span className="text-brand-blue-light font-bold block mb-1">Exponentials</span>
                        <p className="text-xs text-gray-400">Rapid growth (e^x). Good for viral growth or compounding interest.</p>
                    </div>
                    <div className="bg-brand-gray-darker p-4 rounded border border-gray-700">
                        <span className="text-green-400 font-bold block mb-1">Thresholds (Trees)</span>
                        <p className="text-xs text-gray-400">"If-Then" rules. Good for identifying sudden changes or segments (e.g., "Sales drop if price > $10").</p>
                    </div>
                </div>
            </div>

            {/* DECISION TREE DEEP DIVE */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                     <h4 className="text-xl font-bold text-white mb-4">The Decision Tree Solution</h4>
                     <p className="text-brand-gray mb-4">
                         <strong>Decision Tree Regression</strong> solves non-linearity by dividing the dataset into smaller and smaller regions based on <strong>Thresholds</strong>.
                     </p>
                     <ul className="space-y-3 text-brand-gray list-disc list-inside">
                         <li>It asks a series of Yes/No questions (e.g., "Is Fuel Sales &lt; 0.7?").</li>
                         <li>It splits the data to minimize variance (MSE) in the resulting groups.</li>
                         <li>The final prediction is the average value of all data points in that "leaf".</li>
                     </ul>
                </div>
                <div className="bg-brand-gray-dark p-6 rounded-xl border border-brand-gray-dark flex items-center justify-center">
                    <div className="text-center">
                        <div className="text-6xl mb-4">🌳</div>
                        <p className="text-white font-bold">"Cutting the Ocean"</p>
                        <p className="text-sm text-brand-gray mt-2">Instead of one line for the whole ocean,<br/>we freeze it and cut it into blocks.</p>
                    </div>
                </div>
            </div>

            <DecisionTreeDemo />

            {/* PYTHON BLOCK: DECISION TREES */}
            <div className="mt-8 border-l-4 border-yellow-500 pl-6">
                <h4 className="text-xl font-bold text-white mb-2">🐍 Python Implementation: Decision Trees</h4>
                <p className="text-brand-gray mb-4">
                    For Decision Trees, we typically use <code className="text-yellow-400">scikit-learn</code> instead of statsmodels.
                </p>
                <CodeBlock 
                    title="Decision Tree Regressor" 
                    code={`from sklearn.tree import DecisionTreeRegressor

# 1. Initialize
# max_depth=4 limits the tree growth to prevent Overfitting
dt_model = DecisionTreeRegressor(max_depth=4, random_state=42)

# 2. Fit
dt_model.fit(X_train, y_train)

# 3. Feature Importance
# Shows which variables were most useful for splitting
print(dt_model.feature_importances_)`}
                    description="Unlike Linear Regression, we don't get coefficients. Instead, we look at Feature Importance."
                />
            </div>

            {/* VISUALIZING THE TREE */}
            <div className="bg-brand-gray-dark p-6 rounded-xl border border-brand-gray-dark shadow-lg mt-8">
                 <h4 className="text-xl font-bold text-white mb-4">Visualizing the Model</h4>
                 <div className="flex flex-col md:flex-row gap-8">
                     <div className="flex-1">
                         <p className="text-brand-gray mb-4 text-sm">
                             Unlike "Black Box" models, Decision Trees are transparent. You can plot the entire logic flow to explain decisions to stakeholders.
                         </p>
                         <div className="bg-white p-4 rounded text-black font-mono text-xs overflow-x-auto border-4 border-gray-700">
                             <div>|--- fuel_PY1 &lt;= 0.703</div>
                             <div className="pl-4">|--- location_score &lt;= 0.5</div>
                             <div className="pl-8">|--- value: <span className="font-bold bg-green-200 px-1">24500</span> (Leaf)</div>
                             <div className="pl-4">|--- location_score &gt; 0.5</div>
                             <div className="pl-8">|--- value: <span className="font-bold bg-green-200 px-1">31200</span> (Leaf)</div>
                             <div>|--- fuel_PY1 &gt; 0.703</div>
                             <div className="pl-4">|--- value: <span className="font-bold bg-green-200 px-1">45000</span> (Leaf)</div>
                         </div>
                         <p className="text-xs text-gray-500 mt-2 italic">A simplified text representation of a tree structure.</p>
                     </div>
                     <div className="flex-1">
                         <CodeBlock 
                             title="Plotting the Tree" 
                             code={`from sklearn.tree import plot_tree
import matplotlib.pyplot as plt

plt.figure(figsize=(20,10))
plot_tree(dt_model, filled=True, feature_names=X.columns)
plt.show()`}
                             description="You can also use 'export_text' for a simple printed version."
                         />
                     </div>
                 </div>
            </div>
        </section>

        {/* SECTION 6: BUSINESS USE CASES (POPUP) */}
        <RegressionUseCases />

        {/* SECTION 7: SUMMARY */}
         <section className="bg-gradient-to-br from-brand-gray-dark to-brand-gray-darker p-8 rounded-xl border border-brand-gray-dark shadow-2xl">
             <h3 className="text-2xl font-bold text-white mb-8 text-center">Summary: Which model to choose?</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                 <div className="relative">
                     <div className="absolute -left-4 top-0 bottom-0 w-1 bg-brand-blue rounded-full"></div>
                     <h4 className="text-xl text-brand-blue-light font-bold mb-4 pl-2">Linear Regression</h4>
                     <ul className="space-y-3 text-brand-gray text-sm">
                         <li className="flex items-start gap-2"><span className="text-brand-blue">✓</span> <span>Best for simple, linear relationships.</span></li>
                         <li className="flex items-start gap-2"><span className="text-brand-blue">✓</span> <span>Highly interpretable (Coefficients tell you exactly how X affects Y).</span></li>
                         <li className="flex items-start gap-2"><span className="text-brand-blue">✓</span> <span>Less prone to overfitting on small datasets.</span></li>
                         <li className="flex items-start gap-2"><span className="text-red-400">✗</span> <span>Fails on complex, curved data.</span></li>
                     </ul>
                 </div>
                 <div className="relative">
                     <div className="absolute -left-4 top-0 bottom-0 w-1 bg-green-500 rounded-full"></div>
                     <h4 className="text-xl text-green-400 font-bold mb-4 pl-2">Decision Trees</h4>
                     <ul className="space-y-3 text-brand-gray text-sm">
                         <li className="flex items-start gap-2"><span className="text-green-500">✓</span> <span>Can model any shape (non-linear, step-functions).</span></li>
                         <li className="flex items-start gap-2"><span className="text-green-500">✓</span> <span>Handles interactions between variables automatically.</span></li>
                         <li className="flex items-start gap-2"><span className="text-red-400">✗</span> <span>Prone to <strong>Overfitting</strong> (memorizing noise) if the tree is too deep.</span></li>
                         <li className="flex items-start gap-2"><span className="text-red-400">✗</span> <span>Harder to interpret globally than a simple coefficient.</span></li>
                     </ul>
                 </div>
             </div>
         </section>
    </div>
  );
};

export default Module2;
