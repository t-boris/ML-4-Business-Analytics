
import React from 'react';
import SigmoidDemo from './SigmoidDemo';
import ConfusionMatrixInteractive from './ConfusionMatrixInteractive';
import KNNDemo from './KNNDemo';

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

const Module3: React.FC = () => {
    return (
        <div className="space-y-20 animate-fade-in pb-20">
            {/* HEADER SECTION */}
            <section className="text-center max-w-4xl mx-auto">
                <h2 className="text-4xl font-bold text-white mb-6">Module 3: Classification Algorithms</h2>
                <p className="text-xl text-brand-gray mb-8 leading-relaxed">
                    Unlike Regression (predicting numbers), <strong>Classification</strong> is about predicting <span className="text-brand-blue-light">categories</span>. 
                    Yes/No, Spam/Ham, High Profit/Low Profit. We will cover Logistic Regression, Decision Trees, and KNN.
                </p>
            </section>

            {/* SECTION 1: CONCEPTS & TECA CONTEXT */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                     <div className="flex items-center gap-4 mb-6">
                        <div className="bg-brand-blue h-8 w-1"></div>
                        <h3 className="text-2xl font-semibold text-white">1. Business Context: TECA</h3>
                    </div>
                    <div className="prose prose-invert text-brand-gray">
                        <p>
                            TECA operates ~150 convenience stores. They face a strategic problem: <strong>Fuel sales are declining</strong> due to EV adoption.
                        </p>
                        <p>
                            Fuel makes up 67% of revenue but has low margins. 
                            To survive, TECA needs to boost sales of <span className="text-green-400 font-bold">High Gross Profit Margin (GPM)</span> products like:
                        </p>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>Pizza & Sandwiches</li>
                            <li>Dispensed Beverages (Coffee/Soda)</li>
                            <li>Snacks</li>
                        </ul>
                        <div className="bg-brand-gray-dark p-4 rounded-lg border-l-4 border-brand-blue mt-4">
                            <strong className="text-white block mb-1">The Goal</strong>
                            Predict whether a transaction will include a <strong>High GPM</strong> item (1) or not (0), so we can target promotions effectively.
                        </div>
                    </div>
                </div>
                <div className="bg-brand-gray-dark p-6 rounded-xl border border-brand-gray-dark shadow-lg">
                    <h4 className="font-bold text-white mb-4">Classification vs. Regression</h4>
                    <div className="space-y-4">
                        <div className="flex items-center gap-4 bg-brand-gray-darker p-3 rounded border border-gray-700">
                            <div className="w-12 h-12 flex items-center justify-center bg-blue-900/50 rounded-full text-2xl">📏</div>
                            <div>
                                <strong className="text-blue-300 block">Regression</strong>
                                <span className="text-xs text-gray-400">Target is Continuous (e.g., Revenue $105.50)</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 bg-brand-gray-darker p-3 rounded border border-gray-700">
                            <div className="w-12 h-12 flex items-center justify-center bg-green-900/50 rounded-full text-2xl">🏷️</div>
                            <div>
                                <strong className="text-green-300 block">Classification</strong>
                                <span className="text-xs text-gray-400">Target is Categorical (e.g., High GPM vs Low GPM)</span>
                            </div>
                        </div>
                    </div>
                    <div className="mt-6">
                        <h5 className="text-sm font-bold text-white mb-2">Variables Types</h5>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="bg-gray-800 p-2 rounded"><span className="text-brand-blue-light font-bold">Binary</span><br/>0 or 1 (Yes/No)</div>
                            <div className="bg-gray-800 p-2 rounded"><span className="text-purple-400 font-bold">Continuous</span><br/>Infinite scale</div>
                            <div className="bg-gray-800 p-2 rounded"><span className="text-yellow-400 font-bold">Categorical</span><br/>Labels (Red, Blue)</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 2: LOGISTIC REGRESSION CONCEPTS */}
            <section className="space-y-8">
                <div className="flex items-center gap-4">
                     <div className="bg-brand-blue h-8 w-1"></div>
                     <h3 className="text-2xl font-bold text-white">2. Logistic Regression: Concepts</h3>
                </div>
                
                <div className="bg-brand-gray-dark p-6 rounded-xl border border-brand-gray-dark">
                    <h4 className="text-lg font-bold text-white mb-2">Why not use a straight line?</h4>
                    <p className="text-brand-gray mb-6">
                        If we use Linear Regression for a binary outcome (0 or 1), the line might predict -0.5 or 1.5. This doesn't make sense as a probability.
                        Instead, we use the <strong>Sigmoid Function</strong> to "squish" the output between 0 and 1.
                    </p>
                    <SigmoidDemo />
                </div>
            </section>

            {/* NEW DETAILED PYTHON & INTERPRETATION SECTION */}
            <section className="bg-brand-gray-darkest p-8 rounded-xl border border-gray-700 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                    <span className="text-9xl font-mono font-bold text-white">PY</span>
                </div>
                
                <div className="flex items-center gap-4 mb-8 relative z-10">
                    <div className="bg-yellow-500 h-10 w-1"></div>
                    <div>
                        <h3 className="text-2xl font-bold text-white">3. Deep Dive: Implementation & Interpretation</h3>
                        <p className="text-brand-gray text-sm">Follows the lecture workflow: Prep -&gt; Inference -&gt; Prediction</p>
                    </div>
                </div>

                <div className="space-y-12 relative z-10">
                    {/* STEP 1: PREP */}
                    <div>
                        <h4 className="text-lg font-bold text-green-400 mb-2">Step 1: Data Preparation</h4>
                        <p className="text-brand-gray mb-4 text-sm">
                            Computers need numbers. We convert text categories (like "Area") into "Dummy Variables" (0s and 1s).
                        </p>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <CodeBlock 
                                title="Preprocessing"
                                code={`# 1. Convert Categories to Numbers
# drop_first=True prevents "Multicollinearity" (redundancy)
teca_df_prep = pd.get_dummies(teca_df, drop_first=True, dtype=int)

# 2. Split Data (Training vs Testing)
X = teca_df_prep.drop('High_GPM', axis=1)
y = teca_df_prep['High_GPM']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.4)`}
                            />
                            <div className="bg-brand-gray-dark p-4 rounded-lg border border-gray-600">
                                <h5 className="font-bold text-white text-sm mb-2">Why <code>drop_first=True</code>?</h5>
                                <p className="text-xs text-brand-gray mb-2">
                                    If you have 3 areas: Cooler, Fresh, Fuel.
                                </p>
                                <ul className="text-xs text-gray-400 list-disc list-inside space-y-1">
                                    <li>If <code>Area_Fresh = 0</code> and <code>Area_Fuel = 0</code>...</li>
                                    <li>Then it <strong>MUST</strong> be "Cooler".</li>
                                    <li>Including a separate "Cooler" column creates mathematical redundancy (Linear Dependence), which breaks Logistic Regression.</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* STEP 2: INFERENCE */}
                    <div>
                        <h4 className="text-lg font-bold text-green-400 mb-2">Step 2: Statistical Inference (Interpretation)</h4>
                        <p className="text-brand-gray mb-4 text-sm">
                            We use <code className="text-yellow-400">statsmodels</code> to understand <em>relationships</em>. This tells us <strong>which variables matter</strong>.
                        </p>
                        <CodeBlock 
                            title="Running the Model"
                            code={`import statsmodels.api as sm

# Fit the Logit model
model = sm.Logit(y_train, X_train).fit()
print(model.summary())`}
                        />
                        
                        {/* INTERPRETATION CARD */}
                        <div className="mt-6 bg-blue-900/20 border border-blue-500/30 p-6 rounded-xl">
                            <h5 className="font-bold text-white mb-4 flex items-center gap-2">
                                <span>🔍</span> How to Read the Output
                            </h5>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* Example 1: Positive */}
                                <div>
                                    <div className="text-xs font-mono text-gray-400 mb-1 border-b border-gray-600 pb-1 flex justify-between">
                                        Example A: "Area_Fresh" <span className="text-green-400 font-bold">↗</span>
                                    </div>
                                    <div className="flex justify-between text-sm font-mono mb-2">
                                        <span className="text-white">Coef: 7.68</span>
                                        <span className="text-green-400">P&gt;|z|: 0.000</span>
                                    </div>
                                    <p className="text-xs text-brand-gray leading-relaxed">
                                        <strong className="text-green-400">Positive & Significant.</strong>
                                        <br/>
                                        Since the Coefficient is positive, items from the "Fresh" area are <strong>more likely</strong> to be High GPM.
                                    </p>
                                </div>

                                {/* Example 2: Negative */}
                                <div>
                                    <div className="text-xs font-mono text-gray-400 mb-1 border-b border-gray-600 pb-1 flex justify-between">
                                        Example B: "Tobacco" <span className="text-orange-400 font-bold">↘</span>
                                    </div>
                                    <div className="flex justify-between text-sm font-mono mb-2">
                                        <span className="text-white">Coef: -2.45</span>
                                        <span className="text-green-400">P&gt;|z|: 0.001</span>
                                    </div>
                                    <p className="text-xs text-brand-gray leading-relaxed">
                                        <strong className="text-orange-400">Negative & Significant.</strong>
                                        <br/>
                                        A <strong>negative coefficient</strong> means the feature reduces the Log Odds. 
                                        So, transactions with Tobacco are <strong>less likely</strong> to be High GPM.
                                    </p>
                                </div>

                                {/* Example 3: Not Significant */}
                                <div>
                                    <div className="text-xs font-mono text-gray-400 mb-1 border-b border-gray-600 pb-1 flex justify-between">
                                        Example C: "Items Sold" <span className="text-gray-600 font-bold">→</span>
                                    </div>
                                    <div className="flex justify-between text-sm font-mono mb-2">
                                        <span className="text-white">Coef: 0.0126</span>
                                        <span className="text-red-400">P&gt;|z|: 0.375</span>
                                    </div>
                                    <p className="text-xs text-brand-gray leading-relaxed">
                                        <strong className="text-gray-400">Not Significant.</strong>
                                        <br/>
                                        The P-value (0.375) is &gt; 0.05. The relationship is likely random noise. We ignore this variable.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6 pt-4 border-t border-blue-500/30">
                                <p className="text-xs text-brand-blue-light">
                                    <strong>Note on Coefficients:</strong> These are "Log Odds". 
                                    <br/>• Positive Coef = Odds Ratio &gt; 1 (More Likely)
                                    <br/>• Negative Coef = Odds Ratio &lt; 1 (Less Likely)
                                    <br/>Example: e<sup>-2.45</sup> ≈ 0.08. The odds of being High GPM drop significantly.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* STEP 3: PREDICTION */}
                    <div>
                        <h4 className="text-lg font-bold text-green-400 mb-2">Step 3: Prediction</h4>
                        <p className="text-brand-gray mb-4 text-sm">
                            We use <code className="text-yellow-400">scikit-learn</code> for the actual prediction pipeline, especially to handle class imbalance.
                        </p>
                        <CodeBlock 
                            title="Making Predictions"
                            code={`from sklearn.linear_model import LogisticRegression

# class_weight='balanced' helps if we have fewer High GPM items than Low GPM
lr = LogisticRegression(class_weight='balanced')
lr.fit(X_train, y_train)

# Get binary predictions (0 or 1)
predictions = lr.predict(X_test)

# Compare Truth vs Prediction
results = pd.concat([X_test, y_test], axis=1)
results['Predicted'] = predictions
print(results.head())`}
                        />
                    </div>
                </div>
            </section>

            {/* SECTION 4: EVALUATION METRICS (Detailed Breakdown) */}
            <section className="space-y-8">
                <div className="flex items-center gap-4">
                     <div className="bg-purple-500 h-8 w-1"></div>
                     <h3 className="text-2xl font-bold text-white">4. Evaluation: The Confusion Matrix</h3>
                </div>

                <div className="bg-brand-gray-dark p-8 rounded-xl border border-brand-gray-dark shadow-xl">
                    <div className="prose prose-invert text-brand-gray max-w-none mb-8">
                        <p className="text-lg">
                            A <strong>Confusion Matrix</strong> is a 2x2 table that helps us see exactly where our model is getting confused. 
                            It compares what <em>actually happened</em> (Rows) with what the model <em>predicted</em> (Columns).
                        </p>
                    </div>

                    {/* The 2x2 Grid Visualization */}
                    <div className="grid grid-cols-[auto_1fr_1fr] gap-4 mb-8">
                        {/* Header Row */}
                        <div className="col-start-2 text-center font-bold text-white bg-brand-gray-darker p-2 rounded border border-gray-600">
                            Predicted: 0 (Low GPM)
                        </div>
                        <div className="text-center font-bold text-white bg-brand-gray-darker p-2 rounded border border-gray-600">
                            Predicted: 1 (High GPM)
                        </div>

                        {/* Row 1: Actual 0 */}
                        <div className="flex items-center justify-end font-bold text-white bg-brand-gray-darker p-2 rounded border border-gray-600 writing-vertical-lr rotate-180 h-32">
                            <span className="transform rotate-90 whitespace-nowrap">Actual: 0 (Low)</span>
                        </div>
                        <div className="bg-blue-900/20 border border-blue-500/50 p-4 rounded hover:bg-blue-900/30 transition-colors">
                            <h5 className="text-blue-300 font-bold mb-1">True Negative (TN)</h5>
                            <p className="text-xs text-gray-400">
                                Model predicted Low Profit, and it <em>was</em> Low Profit.
                                <br/><span className="italic text-gray-500">"Correctly ignored."</span>
                            </p>
                        </div>
                        <div className="bg-red-900/20 border border-red-500/50 p-4 rounded hover:bg-red-900/30 transition-colors">
                            <h5 className="text-red-300 font-bold mb-1">False Positive (FP)</h5>
                            <p className="text-xs text-gray-400">
                                Model predicted High Profit, but it was Low.
                                <br/><span className="italic text-gray-500">"False Alarm."</span>
                            </p>
                        </div>

                        {/* Row 2: Actual 1 */}
                        <div className="flex items-center justify-end font-bold text-white bg-brand-gray-darker p-2 rounded border border-gray-600 h-32">
                             <span className="transform -rotate-90 whitespace-nowrap">Actual: 1 (High)</span>
                        </div>
                        <div className="bg-red-900/20 border border-red-500/50 p-4 rounded hover:bg-red-900/30 transition-colors">
                            <h5 className="text-red-300 font-bold mb-1">False Negative (FN)</h5>
                            <p className="text-xs text-gray-400">
                                Model predicted Low Profit, but it was High.
                                <br/><span className="italic text-gray-500">"Missed Opportunity."</span>
                            </p>
                        </div>
                        <div className="bg-green-900/20 border border-green-500/50 p-4 rounded hover:bg-green-900/30 transition-colors">
                            <h5 className="text-green-300 font-bold mb-1">True Positive (TP)</h5>
                            <p className="text-xs text-gray-400">
                                Model predicted High Profit, and it <em>was</em> High.
                                <br/><span className="italic text-gray-500">"Success!"</span>
                            </p>
                        </div>
                    </div>

                    {/* Detailed Metrics Definitions based on lecture */}
                    <h5 className="font-bold text-xl text-white mt-8 mb-6 border-b border-gray-700 pb-2">5 Key Metrics</h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        
                        {/* Accuracy */}
                        <div className="bg-brand-gray-darker p-4 rounded border border-gray-700">
                            <div className="flex justify-between items-start mb-2">
                                <strong className="text-white">1. Accuracy</strong>
                                <span className="text-xs bg-gray-700 px-2 py-1 rounded text-gray-300 font-mono">(TP+TN)/Total</span>
                            </div>
                            <p className="text-sm text-brand-gray mb-2">
                                The percentage of predictions that were correct.
                            </p>
                            <p className="text-xs text-brand-blue-light italic">
                                "Of all the predictions the model made, what percentage were actually correct?"
                            </p>
                        </div>

                        {/* Precision */}
                        <div className="bg-brand-gray-darker p-4 rounded border border-gray-700">
                            <div className="flex justify-between items-start mb-2">
                                <strong className="text-white">2. Precision</strong>
                                <span className="text-xs bg-gray-700 px-2 py-1 rounded text-gray-300 font-mono">TP/(TP+FP)</span>
                            </div>
                            <p className="text-xs text-gray-400 mb-2 uppercase font-bold">AKA: Positive Predictive Value</p>
                            <p className="text-sm text-brand-gray mb-2">
                                The likelihood the model is right when it makes a positive prediction.
                            </p>
                            <p className="text-xs text-brand-blue-light italic">
                                "Can I rely on the prediction of high gross profit?"
                            </p>
                        </div>

                        {/* Sensitivity */}
                        <div className="bg-brand-gray-darker p-4 rounded border border-gray-700">
                            <div className="flex justify-between items-start mb-2">
                                <strong className="text-white">3. Sensitivity</strong>
                                <span className="text-xs bg-gray-700 px-2 py-1 rounded text-gray-300 font-mono">TP/(TP+FN)</span>
                            </div>
                            <p className="text-xs text-gray-400 mb-2 uppercase font-bold">AKA: Recall, Hit Rate</p>
                            <p className="text-sm text-brand-gray mb-2">
                                The percentage of actual positives that were correctly predicted.
                            </p>
                            <p className="text-xs text-brand-blue-light italic">
                                "How much of the actual high profit items does the model correctly guess?"
                            </p>
                        </div>

                        {/* Specificity */}
                        <div className="bg-brand-gray-darker p-4 rounded border border-gray-700">
                            <div className="flex justify-between items-start mb-2">
                                <strong className="text-white">4. Specificity</strong>
                                <span className="text-xs bg-gray-700 px-2 py-1 rounded text-gray-300 font-mono">TN/(TN+FP)</span>
                            </div>
                            <p className="text-xs text-gray-400 mb-2 uppercase font-bold">AKA: True Negative Rate</p>
                            <p className="text-sm text-brand-gray mb-2">
                                The percentage of actual negatives that were correctly predicted.
                            </p>
                            <p className="text-xs text-brand-blue-light italic">
                                "How much of the actual low profit items does the model correctly guess?"
                            </p>
                        </div>

                        {/* Negative Predictive Value */}
                        <div className="bg-brand-gray-darker p-4 rounded border border-gray-700">
                            <div className="flex justify-between items-start mb-2">
                                <strong className="text-white">5. Neg. Predictive Value</strong>
                                <span className="text-xs bg-gray-700 px-2 py-1 rounded text-gray-300 font-mono">TN/(TN+FN)</span>
                            </div>
                            <p className="text-sm text-brand-gray mb-2">
                                The likelihood the model is right when it makes a negative prediction.
                            </p>
                            <p className="text-xs text-brand-blue-light italic">
                                "Can I rely on the negative prediction?"
                            </p>
                        </div>

                        {/* Trade-off Note */}
                        <div className="bg-blue-900/20 p-4 rounded border border-blue-500/30 flex flex-col justify-center">
                             <strong className="text-brand-blue-light mb-2">The Trade-off</strong>
                             <p className="text-xs text-gray-300">
                                 You often can't maximize all of these at once. Increasing Sensitivity usually lowers Specificity (and vice versa) as you move the threshold.
                             </p>
                        </div>

                    </div>
                </div>

                <div className="bg-brand-gray-darker p-6 rounded-xl border border-brand-gray-dark shadow-lg">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="bg-blue-500 h-6 w-1"></div>
                        <h4 className="text-xl font-bold text-white">Interactive Threshold Simulator</h4>
                    </div>
                    <p className="text-brand-gray mb-6 text-sm">
                        The Confusion Matrix changes based on the <strong>Probability Threshold</strong>. 
                        Usually, we use 0.5 (50%), but changing it affects the trade-off between False Positives and False Negatives.
                    </p>
                    <ConfusionMatrixInteractive />
                </div>
            </section>

             {/* SECTION 5: DECISION TREES (Classification) */}
            <section className="space-y-8">
                 <div className="flex items-center gap-4">
                     <div className="bg-green-500 h-8 w-1"></div>
                     <h3 className="text-2xl font-bold text-white">5. Decision Trees (Classification)</h3>
                </div>
                
                {/* Intro Text */}
                <div className="prose prose-invert text-brand-gray max-w-none">
                    <p>
                        Decision Trees are a supervised algorithm that splits data into smaller groups based on rules. 
                        While similar to Regression Trees, there are two key differences when used for Classification:
                    </p>
                </div>

                {/* Differences Comparison */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-brand-gray-dark p-6 rounded-lg border border-gray-700">
                        <h4 className="text-lg font-bold text-blue-300 mb-2">1. Prediction Method</h4>
                        <div className="space-y-4">
                             <div className="bg-brand-gray-darker p-3 rounded">
                                 <span className="text-xs text-gray-500 uppercase block mb-1">Regression</span>
                                 <span className="text-sm text-gray-300">Predicts the <strong>Average</strong> value of items in the leaf node.</span>
                             </div>
                             <div className="bg-brand-gray-darker p-3 rounded border border-green-500/30">
                                 <span className="text-xs text-gray-500 uppercase block mb-1">Classification</span>
                                 <span className="text-sm text-white">Predicts the <strong>Majority Class</strong> (0 or 1) of items in the leaf node.</span>
                                 <p className="text-xs text-brand-gray mt-1">"If 90% of items in this box are High Profit, predict High Profit for everyone."</p>
                             </div>
                        </div>
                    </div>

                    <div className="bg-brand-gray-dark p-6 rounded-lg border border-gray-700">
                        <h4 className="text-lg font-bold text-blue-300 mb-2">2. Splitting Criteria</h4>
                        <div className="space-y-4">
                             <div className="bg-brand-gray-darker p-3 rounded">
                                 <span className="text-xs text-gray-500 uppercase block mb-1">Regression</span>
                                 <span className="text-sm text-gray-300">Minimizes <strong>MSE</strong> (Variance).</span>
                             </div>
                             <div className="bg-brand-gray-darker p-3 rounded border border-green-500/30">
                                 <span className="text-xs text-gray-500 uppercase block mb-1">Classification</span>
                                 <span className="text-sm text-white">Minimizes <strong>Impurity</strong> (Gini or Entropy).</span>
                                 <p className="text-xs text-brand-gray mt-1">Goal: Create "Homogeneous" groups. (Pure 0s or Pure 1s).</p>
                             </div>
                        </div>
                    </div>
                </div>

                {/* Visual + Concept */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div>
                        <h4 className="font-bold text-white mb-2">How it works</h4>
                        <p className="text-brand-gray mb-4 text-sm">
                            The tree asks a series of Yes/No questions to filter data. 
                            It stops when a node is "Pure" enough or reaches a maximum depth (to prevent overfitting).
                        </p>
                        
                        {/* Pros/Cons List */}
                        <div className="space-y-4 mt-6">
                            <div className="bg-green-900/20 p-3 rounded border border-green-500/20">
                                <strong className="text-green-400 text-sm block mb-1">✅ Pros: Intuitive & Transparent</strong>
                                <p className="text-xs text-brand-gray">
                                    Easy to explain to stakeholders ("If revenue > $4, then..."). 
                                    Great for medical or legal decisions where "Black Box" models aren't allowed.
                                </p>
                            </div>
                            <div className="bg-red-900/20 p-3 rounded border border-red-500/20">
                                <strong className="text-red-400 text-sm block mb-1">❌ Cons: Overfitting & Instability</strong>
                                <p className="text-xs text-brand-gray">
                                    Can memorize "noise" in the data. Small changes in training data can drastically change the tree structure.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg shadow-lg overflow-x-auto border-4 border-brand-gray-dark relative">
                         {/* Simple CSS Tree Visualization - Updated labels if needed */}
                         <div className="absolute top-2 right-2 text-xs text-gray-500 font-bold bg-gray-100 px-2 rounded border">Majority Vote Logic</div>
                         <div className="flex flex-col items-center mt-4">
                            <div className="bg-gray-200 text-black px-4 py-2 rounded border border-gray-400 font-bold text-xs mb-2">Revenue &le; $3.99?</div>
                            <div className="flex w-full justify-around relative">
                                {/* Lines */}
                                <div className="absolute top-0 left-1/4 right-1/4 h-4 border-t-2 border-l-2 border-r-2 border-gray-400"></div>
                                
                                <div className="mt-4 flex flex-col items-center">
                                    <span className="text-xs text-green-700 font-bold mb-1">Yes</span>
                                    <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded border border-blue-300 text-xs text-center">
                                        <div className="text-[10px] text-gray-500">Group: 80% Low</div>
                                        Predict: <strong>Low GPM</strong><br/>(Class 0)
                                    </div>
                                </div>
                                <div className="mt-4 flex flex-col items-center">
                                    <span className="text-xs text-red-700 font-bold mb-1">No</span>
                                    <div className="bg-gray-200 text-black px-3 py-1 rounded border border-gray-400 font-bold text-xs mb-2">Area = Fresh?</div>
                                     {/* Sub-tree */}
                                     <div className="flex gap-4 mt-2">
                                         <div className="bg-green-100 text-green-800 px-2 py-1 rounded border border-green-300 text-[10px] text-center">
                                             <div className="text-[9px] text-gray-500">95% High</div>
                                             Predict: <strong>High</strong>
                                         </div>
                                         <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded border border-blue-300 text-[10px] text-center">
                                             <div className="text-[9px] text-gray-500">60% Low</div>
                                             Predict: <strong>Low</strong>
                                         </div>
                                     </div>
                                </div>
                            </div>
                         </div>
                    </div>
                </div>

                 {/* NEW: PYTHON IMPLEMENTATION BLOCK */}
                 <div className="mt-8 border-l-4 border-yellow-500 pl-6 space-y-6">
                    <div>
                        <h4 className="text-xl font-bold text-white mb-2">🐍 Python Implementation: Classification Tree</h4>
                        <p className="text-brand-gray mb-4">
                            Implementing a Decision Tree involves specific tuning to handle real-world issues like <strong>Overfitting</strong> and <strong>Class Imbalance</strong>.
                        </p>
                    </div>

                    {/* Step 1: Prep */}
                    <div>
                        <h5 className="font-bold text-green-400 text-sm mb-2">Step 1: Data Prep (One Difference)</h5>
                        <p className="text-xs text-brand-gray mb-2">
                            Unlike Logistic Regression, Decision Trees <strong>do not</strong> suffer from Multicollinearity. 
                            We often keep all dummy variables (<code>drop_first=False</code>) so the tree can ask direct questions like "Is it Area X?" rather than inferring it.
                        </p>
                        <CodeBlock 
                            title="Prep for Trees"
                            code={`# We keep ALL columns (drop_first=False)
teca_df_prep_dtc = pd.get_dummies(teca_df, drop_first=False, dtype=int)

X = teca_df_prep_dtc.drop('High_GPM', axis=1)
y = teca_df_prep_dtc['High_GPM']

# Use same split as Logistic Regression for fair comparison
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.4, random_state=42)`}
                        />
                    </div>

                    {/* Step 2: Training & Pruning */}
                    <div>
                        <h5 className="font-bold text-green-400 text-sm mb-2">Step 2: Training with "Stopping Rules"</h5>
                        <p className="text-xs text-brand-gray mb-2">
                            If we let the tree grow forever, it will create a leaf for every single unique transaction (Overfitting). 
                            We use <code>max_depth</code> to limit growth.
                        </p>
                        <CodeBlock 
                            title="Training the Classifier"
                            code={`from sklearn.tree import DecisionTreeClassifier

# max_depth=6: Stop splitting after 6 levels (Prevents overfitting)
# class_weight='balanced': Pay more attention to the minority class (High GPM)
dtc = DecisionTreeClassifier(max_depth=6, class_weight='balanced', random_state=42)

dtc.fit(X_train, y_train)`}
                        />
                    </div>

                    {/* Step 3: Visualization & Importance */}
                    <div>
                        <h5 className="font-bold text-green-400 text-sm mb-2">Step 3: Visualization & Feature Importance</h5>
                        <p className="text-xs text-brand-gray mb-2">
                            Trees are "White Box" models. We can plot them to see the exact flowchart logic, or check which features caused the most efficient splits (Gini reduction).
                        </p>
                        <CodeBlock 
                            title="Visualization & Importance"
                            code={`from sklearn.tree import plot_tree

# 1. Visualize the Flowchart
plt.figure(figsize=(20,10))
plot_tree(dtc, filled=True, feature_names=X.columns)
plt.show()

# 2. Check what mattered most
# Returns an array of scores (sum to 1)
print(dtc.feature_importances_)
# Output suggests 'Revenue' and 'Area_Fresh' are top drivers.`}
                        />
                    </div>

                    {/* NEW STEP 4: INTERPRETING THE RESULTS */}
                    <div>
                        <h5 className="font-bold text-green-400 text-sm mb-2">Step 4: Interpreting the Results (TECA Case Study)</h5>
                        <div className="bg-brand-gray-darker p-4 rounded border border-gray-700 space-y-4">
                             <div>
                                <strong className="text-white text-xs uppercase tracking-widest block mb-1">A. What drives profit? (Feature Importance)</strong>
                                <p className="text-sm text-brand-gray mb-2">
                                    The model tells us exactly which variables separate High GPM from Low GPM items. For TECA:
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
                                    <div className="bg-gray-800 p-2 rounded border-l-2 border-yellow-500">
                                        1. Revenue
                                        <span className="block text-gray-500">Most Critical</span>
                                    </div>
                                    <div className="bg-gray-800 p-2 rounded border-l-2 border-yellow-500">
                                        2. Area_Fresh
                                        <span className="block text-gray-500">High Importance</span>
                                    </div>
                                    <div className="bg-gray-800 p-2 rounded border-l-2 border-yellow-500">
                                        3. Area_Dispensed
                                        <span className="block text-gray-500">Medium Importance</span>
                                    </div>
                                </div>
                             </div>

                             <div>
                                <strong className="text-white text-xs uppercase tracking-widest block mb-1">B. The "Root" Cause</strong>
                                <p className="text-sm text-brand-gray">
                                    The very first question the tree asks (The Root Node) is: <span className="text-green-300 font-mono">Is Revenue &le; 3.995?</span>
                                    <br/>This suggests that price point is the single strongest indicator of margin category.
                                </p>
                             </div>

                             <div>
                                <strong className="text-white text-xs uppercase tracking-widest block mb-1">C. Prediction Accuracy</strong>
                                <p className="text-sm text-brand-gray mb-2">Comparing our predictions to the "Answer Key" (y_test):</p>
                                <table className="w-full text-xs text-left text-gray-400 font-mono">
                                    <thead className="bg-gray-800 text-gray-500">
                                        <tr><th className="p-1">Row</th><th className="p-1">Actual</th><th className="p-1">Prediction</th><th className="p-1">Result</th></tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-700">
                                        <tr><td className="p-1">1</td><td className="text-green-400">High</td><td className="text-green-400">High</td><td>✅ Correct</td></tr>
                                        <tr><td className="p-1">2</td><td className="text-blue-400">Low</td><td className="text-blue-400">Low</td><td>✅ Correct</td></tr>
                                        <tr><td className="p-1 text-gray-600 italic">...</td><td colSpan={3}></td></tr>
                                        <tr><td className="p-1">7</td><td className="text-green-400">High</td><td className="text-blue-400">Low</td><td>❌ <span className="text-red-400">Error (False Neg)</span></td></tr>
                                    </tbody>
                                </table>
                             </div>
                        </div>
                    </div>
                 </div>
            </section>

             {/* SECTION 6: KNN */}
            <section className="space-y-8">
                 <div className="flex items-center gap-4">
                     <div className="bg-orange-500 h-8 w-1"></div>
                     <h3 className="text-2xl font-bold text-white">6. K-Nearest Neighbors (KNN)</h3>
                </div>

                {/* ANALOGY BLOCK */}
                <div className="bg-brand-gray-dark p-6 rounded-xl border border-brand-gray-dark shadow-lg">
                    <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                        <span>🌸</span> The Intuition: The Botanical Garden
                    </h4>
                    <p className="text-brand-gray text-sm leading-relaxed mb-4">
                        Imagine you find a new, unlabeled plant sprout in a garden. You don't know what it is, so you look at its neighbors.
                    </p>
                    <ul className="list-disc list-inside text-sm text-brand-gray space-y-1 mb-4">
                        <li>You look at the <strong>5 nearest plants</strong> (K=5).</li>
                        <li>You see: 3 Bougainvilleas, 1 Raspberry, 1 Jacaranda.</li>
                        <li><strong>Conclusion:</strong> Since the majority (3/5) are Bougainvilleas, your plant is likely a Bougainvillea.</li>
                    </ul>
                    <p className="text-xs text-brand-blue-light italic border-t border-gray-700 pt-2">
                        This is exactly how KNN works: it classifies new data based on the majority vote of its closest neighbors in the training data.
                    </p>
                </div>

                {/* VISUALIZER - UPDATED LAYOUT */}
                <div className="flex flex-col gap-8">
                    <div className="w-full">
                        <KNNDemo />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-brand-gray-darker p-4 rounded border border-gray-700 h-full">
                            <strong className="text-white block mb-2 text-lg">Effect of 'K'</strong>
                            <p className="text-xs text-gray-400 mb-2">
                                K is a "Hyperparameter" we choose.
                            </p>
                            <ul className="text-xs text-gray-500 space-y-2">
                                <li><strong className="text-blue-400">Small K (e.g., 1):</strong> Sensitive to noise. Can overfit specific data points (the map looks like islands).</li>
                                <li><strong className="text-green-400">Large K (e.g., 7+):</strong> Smoother boundaries. Can underfit if too large (the map looks too simple).</li>
                                <li><strong className="text-yellow-400">Rule of Thumb:</strong> Start with <code className="bg-gray-800 px-1 rounded">sqrt(N)</code> (Square root of total rows). Use an <strong>odd number</strong> to avoid ties!</li>
                            </ul>
                        </div>
                        <div className="bg-brand-gray-darker p-4 rounded border border-gray-700 h-full">
                            <strong className="text-white block mb-2 text-lg">Lazy & Non-Parametric</strong>
                            <p className="text-sm text-gray-400 mb-4">
                                KNN is unique because it assumes <strong>nothing</strong> about the data shape (Non-Parametric). It doesn't find a line or a tree structure.
                            </p>
                            <div className="grid grid-cols-2 gap-4 text-center">
                                <div className="bg-green-900/20 p-3 rounded border border-green-500/30">
                                    <div className="font-bold text-green-400 text-sm">Training: Instant</div>
                                    <div className="text-[10px] text-gray-500">Just "memorizes" data</div>
                                </div>
                                <div className="bg-red-900/20 p-3 rounded border border-red-500/30">
                                    <div className="font-bold text-red-400 text-sm">Prediction: Slow</div>
                                    <div className="text-[10px] text-gray-500">Must measure distance to every single point</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PYTHON IMPLEMENTATION */}
                <div className="mt-8 border-l-4 border-yellow-500 pl-6 space-y-6">
                    <div>
                        <h4 className="text-xl font-bold text-white mb-2">🐍 Python Implementation: KNN</h4>
                        <p className="text-brand-gray mb-4">
                            KNN relies on <strong>Distance</strong> (Euclidean). This creates a unique problem: if one variable is in Millions (Revenue) and another is 0-1 (Coupon Used), the Revenue will dominate the distance calculation.
                        </p>
                    </div>

                    <div>
                        <h5 className="font-bold text-green-400 text-sm mb-2">Step 1: Standardization (CRITICAL)</h5>
                        <p className="text-xs text-brand-gray mb-2">
                            We must use `StandardScaler` to force all variables onto the same scale (Mean=0, Variance=1) so they contribute equally to the distance.
                        </p>
                        <CodeBlock 
                            title="Scaling Data"
                            code={`from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier

# 1. Scale the data
scaler = StandardScaler()
# Fit on TRAINING data only to avoid "Data Leakage"
scaler.fit(X_train) 

# Transform both sets
X_train_scaled = scaler.transform(X_train)
X_test_scaled = scaler.transform(X_test)`}
                        />
                    </div>

                    <div>
                         <h5 className="font-bold text-green-400 text-sm mb-2">Step 2: Train & Predict (TECA Example)</h5>
                         <p className="text-xs text-brand-gray mb-2">
                             For the TECA dataset with 120,000 rows, our K rule of thumb is <code className="bg-gray-800 px-1 rounded">sqrt(120,000) ≈ 346</code>. We pick <strong>347</strong> (odd number).
                         </p>
                         <CodeBlock 
                            title="Running KNN"
                            code={`import math

# 2. Choose K (Square root of N)
k = 347 # approx sqrt(120,000)

# 3. Train
knn = KNeighborsClassifier(n_neighbors=k)
knn.fit(X_train_scaled, y_train)

# 4. Predict
y_pred = knn.predict(X_test_scaled)`}
                        />
                    </div>
                </div>
            </section>

            {/* SUMMARY COMPARISON */}
            <section className="bg-gradient-to-br from-brand-gray-dark to-brand-gray-darker p-8 rounded-xl border border-brand-gray-dark shadow-2xl">
                <h3 className="text-2xl font-bold text-white mb-6 text-center">Model Comparison: TECA Results</h3>
                <div className="overflow-x-auto mb-8">
                    <table className="w-full text-sm text-left text-brand-gray">
                        <thead className="text-xs text-white uppercase bg-gray-700">
                            <tr>
                                <th className="px-6 py-3">Model</th>
                                <th className="px-6 py-3">Key Strength</th>
                                <th className="px-6 py-3">Best Metric</th>
                                <th className="px-6 py-3">Weakness</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="bg-gray-800 border-b border-gray-700">
                                <td className="px-6 py-4 font-bold text-white">Logistic Regression</td>
                                <td className="px-6 py-4">Catches the Positives</td>
                                <td className="px-6 py-4 text-green-400">Sensitivity (~84%)</td>
                                <td className="px-6 py-4 text-red-400">Low Precision (68%)</td>
                            </tr>
                            <tr className="bg-gray-800 border-b border-gray-700">
                                <td className="px-6 py-4 font-bold text-white">Decision Tree</td>
                                <td className="px-6 py-4">Avoids False Alarms</td>
                                <td className="px-6 py-4 text-green-400">Specificity (~91%)</td>
                                <td className="px-6 py-4 text-yellow-500">Slightly lower Sensitivity</td>
                            </tr>
                            <tr className="bg-gray-800">
                                <td className="px-6 py-4 font-bold text-white">KNN</td>
                                <td className="px-6 py-4">Balanced / Middle Ground</td>
                                <td className="px-6 py-4 text-yellow-400">Consistent across all</td>
                                <td className="px-6 py-4">Slow prediction time</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* STRATEGIC CHOICE BLOCK */}
                <div className="border-t border-gray-700 pt-6">
                    <h4 className="text-xl font-bold text-white mb-4 text-center">So... Which model do you choose?</h4>
                    <p className="text-center text-brand-gray mb-6 text-sm">The "Best" model depends entirely on the cost of being wrong.</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-brand-gray-dark p-6 rounded-lg border-l-4 border-brand-blue shadow-lg">
                            <h5 className="font-bold text-white mb-2 text-lg">Scenario A: "FOMO"</h5>
                            <div className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-2">Maximize High GPM Sales</div>
                            <p className="text-sm text-gray-300 leading-relaxed mb-4">
                                "We don't care if we accidentally send a coupon to a low-profit customer. We just cannot afford to miss a single High Profit customer."
                            </p>
                            <div className="bg-brand-gray-darker p-3 rounded">
                                <span className="text-gray-500 text-xs">Winner:</span>
                                <div className="text-brand-blue-light font-bold">Logistic Regression</div>
                                <div className="text-xs text-gray-400">Highest Sensitivity (84%)</div>
                            </div>
                        </div>

                        <div className="bg-brand-gray-dark p-6 rounded-lg border-l-4 border-green-500 shadow-lg">
                            <h5 className="font-bold text-white mb-2 text-lg">Scenario B: "Cost Control"</h5>
                            <div className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-2">Minimize Waste</div>
                            <p className="text-sm text-gray-300 leading-relaxed mb-4">
                                "Promotions are expensive! We should only send them if we are absolutely sure the customer is High Profit."
                            </p>
                            <div className="bg-brand-gray-darker p-3 rounded">
                                <span className="text-gray-500 text-xs">Winner:</span>
                                <div className="text-green-400 font-bold">Decision Tree</div>
                                <div className="text-xs text-gray-400">Highest Specificity (91%)</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Module3;
