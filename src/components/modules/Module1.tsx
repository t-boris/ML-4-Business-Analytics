import React from 'react';
import { KEY_CONCEPTS, MOCK_DATA, WORKFLOW_STEPS } from '../../constants';
import { TaskType } from '../../types';
import { useWorkflowState, useDataPreprocessing } from '../../hooks';
import { ProgressBar, SectionHeader } from '../common';
import ConceptCard from '../shared/ConceptCard';
import DataTable from '../shared/DataTable';
import { CheckCircleIcon } from '../shared/Icons';

const Module1: React.FC = () => {
  const {
    task,
    currentStep,
    modelTrained,
    preprocessing,
    setCurrentStep,
    setPreprocessing,
    startWorkflow,
    resetWorkflow,
  } = useWorkflowState();

  const { headers: dataTableHeaders, rows: dataTableRows } = useDataPreprocessing(
    MOCK_DATA,
    preprocessing,
    task
  );

  const renderEvaluation = () => {
    switch (task) {
      case TaskType.CLASSIFICATION:
        return (
          <div>
            <h4 className="font-bold text-lg mb-2 text-white">Classification Performance</h4>
            <p className="text-sm text-brand-gray mb-4">
              We check how many "guesses" the model got right on the test set.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-brand-gray-dark p-4 rounded-lg border border-gray-700">
                <div className="text-3xl font-bold text-green-400">83.3%</div>
                <div className="text-sm text-brand-gray">Accuracy</div>
                <p className="text-xs text-gray-500 mt-1">Percentage of correct predictions.</p>
              </div>
              <div className="bg-brand-gray-dark p-4 rounded-lg border border-gray-700">
                <h5 className="font-bold mb-2 text-white">Confusion Matrix</h5>
                <div className="grid grid-cols-2 gap-1 text-center text-xs">
                  <div className="p-2 bg-green-900/40 rounded border border-green-800 text-green-200">True Neg: 1</div>
                  <div className="p-2 bg-red-900/40 rounded border border-red-800 text-red-200">False Pos: 0</div>
                  <div className="p-2 bg-red-900/40 rounded border border-red-800 text-red-200">False Neg: 1</div>
                  <div className="p-2 bg-green-900/40 rounded border border-green-800 text-green-200">True Pos: 4</div>
                </div>
              </div>
            </div>
          </div>
        );
      case TaskType.REGRESSION:
        return (
          <div>
            <h4 className="font-bold text-lg mb-2 text-white">Regression Performance</h4>
            <p className="text-sm text-brand-gray mb-4">
              We measure how far off our predicted numbers were from the actual numbers.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-brand-gray-dark p-4 rounded-lg border border-gray-700">
                <div className="text-3xl font-bold text-green-400">12.34</div>
                <div className="text-sm text-brand-gray">RMSE</div>
                <p className="text-xs text-gray-500 mt-1">"Root Mean Squared Error" - On average, we are off by ~$12.34.</p>
              </div>
              <div className="bg-brand-gray-dark p-4 rounded-lg border border-gray-700">
                <div className="text-3xl font-bold text-green-400">0.88</div>
                <div className="text-sm text-brand-gray">R-squared (R²)</div>
                <p className="text-xs text-gray-500 mt-1">We explain 88% of the variance in profit.</p>
              </div>
            </div>
          </div>
        );
      case TaskType.CLUSTERING:
        return (
          <div>
            <h4 className="font-bold text-lg mb-2 text-white">Clustering Results (k=3)</h4>
            <p className="text-sm text-brand-gray mb-4">
              Since there are no "correct" answers in unsupervised learning, we inspect the groups created to see if they make intuitive sense.
            </p>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="p-4 rounded-lg bg-red-900/30 border border-red-800 flex-1">
                <span className="font-bold text-red-300">Cluster 1</span>
                <p className="text-xs mt-1 text-gray-400">High Cost, Low Volume<br/>(New York, Boston)</p>
              </div>
              <div className="p-4 rounded-lg bg-blue-900/30 border border-blue-800 flex-1">
                <span className="font-bold text-blue-300">Cluster 2</span>
                <p className="text-xs mt-1 text-gray-400">Low Cost, High Volume<br/>(Chicago)</p>
              </div>
              <div className="p-4 rounded-lg bg-yellow-900/30 border border-yellow-800 flex-1">
                <span className="font-bold text-yellow-300">Cluster 3</span>
                <p className="text-xs mt-1 text-gray-400">Balanced Performance<br/>(San Francisco, Miami)</p>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const renderPrediction = () => {
    switch (task) {
      case TaskType.CLASSIFICATION:
        return (
          <div className="bg-brand-gray-dark p-6 rounded-lg border border-brand-gray-dark shadow-lg">
            <h4 className="text-white font-bold mb-2">Scenario</h4>
            <p className="text-sm text-brand-gray mb-4">A new transaction comes in from <span className="text-white">New York</span> with a cost of <span className="text-white">$80</span>.</p>
            <div className="p-4 bg-brand-gray-darker rounded-lg border border-gray-700">
              <span className="text-xs text-gray-500 uppercase tracking-widest">Model Output</span>
              <div className="flex items-center gap-4 mt-2">
                <div className="text-3xl font-bold text-green-400">1</div>
                <span className="text-brand-gray text-sm">(High Margin)</span>
              </div>
            </div>
            <p className="text-xs text-brand-gray mt-4 italic">The model learned that New York transactions usually have high margins.</p>
          </div>
        );
      case TaskType.REGRESSION:
        return (
          <div className="bg-brand-gray-dark p-6 rounded-lg border border-brand-gray-dark shadow-lg">
            <h4 className="text-white font-bold mb-2">Scenario</h4>
            <p className="text-sm text-brand-gray mb-4">We need to forecast profit for a store in <span className="text-white">Chicago</span> with <span className="text-white">$150</span> in costs.</p>
            <div className="p-4 bg-brand-gray-darker rounded-lg border border-gray-700">
              <span className="text-xs text-gray-500 uppercase tracking-widest">Model Output</span>
              <div className="flex items-center gap-4 mt-2">
                <div className="text-3xl font-bold text-green-400">$68.50</div>
                <span className="text-brand-gray text-sm">Predicted Gross Profit</span>
              </div>
            </div>
            <p className="text-xs text-brand-gray mt-4 italic">Based on the learned line (slope and intercept), this is the expected value.</p>
          </div>
        );
      case TaskType.CLUSTERING:
        return (
          <div className="bg-brand-gray-dark p-6 rounded-lg border border-brand-gray-dark shadow-lg">
            <h4 className="text-white font-bold mb-2">Scenario</h4>
            <p className="text-sm text-brand-gray mb-4">A new store location opens with <span className="text-white">moderate costs</span> and <span className="text-white">average sales volume</span>.</p>
            <div className="p-4 bg-brand-gray-darker rounded-lg border border-gray-700">
              <span className="text-xs text-gray-500 uppercase tracking-widest">Model Output</span>
              <div className="flex items-center gap-4 mt-2">
                <div className="text-3xl font-bold text-yellow-400">Cluster 3</div>
                <span className="text-brand-gray text-sm">(Balanced Performance)</span>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-20 pb-20 animate-fade-in">
      {/* HEADER SECTION */}
      <section className="text-center max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-6">Module 1: The Machine Learning Workflow</h2>
        <p className="text-xl text-brand-gray mb-8 leading-relaxed">
          Machine Learning isn't magic; it's a <strong>structured process</strong>.
          Whether you're predicting stock prices or classifying emails, you always follow the same journey:
          Prepare the data, Train the algorithm, and Evaluate the results.
        </p>
      </section>

      {/* SECTION 1: CONCEPTS */}
      <section id="concepts">
        <SectionHeader number={1} title="Core Concepts" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {KEY_CONCEPTS.map((concept) => (
            <ConceptCard key={concept.term} concept={concept} />
          ))}
        </div>
      </section>

      {/* SECTION 2: SIMULATOR */}
      <section id="workflow-demo">
        <SectionHeader number={2} title="Interactive Simulator" />

        <div className="bg-brand-gray-darker p-6 sm:p-8 rounded-xl shadow-2xl border border-brand-gray-dark">
          {!task && (
            <div className="text-center py-10">
              <h3 className="text-2xl font-bold mb-4 text-white">Step 1: Choose a Business Problem</h3>
              <p className="text-brand-gray mb-8 max-w-2xl mx-auto">
                Everything starts with a question. The type of question determines the type of Machine Learning task you need.
              </p>
              <div className="flex flex-col md:flex-row justify-center gap-4">
                <button
                  onClick={() => startWorkflow(TaskType.CLASSIFICATION)}
                  className="bg-brand-gray-dark border border-brand-gray hover:border-brand-blue hover:bg-brand-gray-darkest text-white p-6 rounded-xl transition-all duration-300 text-left w-full md:w-64 group"
                >
                  <div className="text-brand-blue mb-2 text-xl group-hover:scale-110 transition-transform">🏷</div>
                  <div className="font-bold mb-1">Classification</div>
                  <div className="text-xs text-gray-400">Predict a category (Yes/No, Spam/Ham)</div>
                </button>

                <button
                  onClick={() => startWorkflow(TaskType.REGRESSION)}
                  className="bg-brand-gray-dark border border-brand-gray hover:border-brand-blue hover:bg-brand-gray-darkest text-white p-6 rounded-xl transition-all duration-300 text-left w-full md:w-64 group"
                >
                  <div className="text-brand-blue mb-2 text-xl group-hover:scale-110 transition-transform">📈</div>
                  <div className="font-bold mb-1">Regression</div>
                  <div className="text-xs text-gray-400">Predict a continuous number (Price, Profit)</div>
                </button>

                <button
                  onClick={() => startWorkflow(TaskType.CLUSTERING)}
                  className="bg-brand-gray-dark border border-brand-gray hover:border-brand-blue hover:bg-brand-gray-darkest text-white p-6 rounded-xl transition-all duration-300 text-left w-full md:w-64 group"
                >
                  <div className="text-brand-blue mb-2 text-xl group-hover:scale-110 transition-transform">🧩</div>
                  <div className="font-bold mb-1">Clustering</div>
                  <div className="text-xs text-gray-400">Find natural groups in data</div>
                </button>
              </div>
            </div>
          )}

          {task && (
            <div>
              <div className="mb-12">
                <ProgressBar steps={WORKFLOW_STEPS} currentStep={currentStep} />
              </div>

              {/* Step 2: Preprocessing */}
              {currentStep === 1 && (
                <div className="animate-fade-in">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">Step 2: Data Preprocessing</h3>
                      <p className="text-brand-gray">
                        Real-world data is messy. Algorithms speak math, not English.
                        We must translate our data into a clean, numerical format.
                      </p>
                    </div>
                    <div className="bg-blue-900/30 text-blue-200 text-xs px-3 py-1 rounded border border-blue-500/30">
                      Task: {task}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                    <div className="bg-brand-gray-dark p-4 rounded-lg border border-gray-700 hover:border-gray-500 transition-colors">
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={preprocessing.reduceCardinality}
                          onChange={(e) =>
                            setPreprocessing((p) => ({ ...p, reduceCardinality: e.target.checked }))
                          }
                          className="form-checkbox h-5 w-5 text-brand-blue bg-gray-800 border-gray-600 rounded focus:ring-brand-blue"
                        />
                        <span className="font-bold text-white">Reduce Cardinality</span>
                      </label>
                      <p className="text-xs text-brand-gray mt-2">
                        <strong>Why?</strong> Too many categories create noise. We group rare items into "Other" to help the model focus on major trends.
                      </p>
                    </div>
                    <div className="bg-brand-gray-dark p-4 rounded-lg border border-gray-700 hover:border-gray-500 transition-colors">
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={preprocessing.oneHotEncode}
                          onChange={(e) =>
                            setPreprocessing((p) => ({ ...p, oneHotEncode: e.target.checked }))
                          }
                          className="form-checkbox h-5 w-5 text-brand-blue bg-gray-800 border-gray-600 rounded focus:ring-brand-blue"
                        />
                        <span className="font-bold text-white">One-Hot Encode</span>
                      </label>
                      <p className="text-xs text-brand-gray mt-2">
                        <strong>Why?</strong> Computers can't multiply text like 'Chicago'. We convert locations into 1s and 0s (binary flags).
                      </p>
                    </div>
                    <div className="bg-brand-gray-dark p-4 rounded-lg border border-gray-700 hover:border-gray-500 transition-colors">
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={preprocessing.standardize}
                          onChange={(e) =>
                            setPreprocessing((p) => ({ ...p, standardize: e.target.checked }))
                          }
                          className="form-checkbox h-5 w-5 text-brand-blue bg-gray-800 border-gray-600 rounded focus:ring-brand-blue"
                        />
                        <span className="font-bold text-white">Standardize</span>
                      </label>
                      <p className="text-xs text-brand-gray mt-2">
                        <strong>Why?</strong> If one column is 0-1 (Margin) and another is 0-1000 (Cost), the algorithm might ignore Margin. Scaling fixes this.
                      </p>
                    </div>
                    <div className="bg-brand-gray-dark p-4 rounded-lg border border-gray-700 hover:border-gray-500 transition-colors">
                      <label htmlFor="splitRange" className="block mb-2 text-sm font-bold text-white">
                        Train/Test Split: {preprocessing.trainTestSplit}%
                      </label>
                      <input
                        id="splitRange"
                        type="range"
                        min="10"
                        max="90"
                        value={preprocessing.trainTestSplit}
                        onChange={(e) =>
                          setPreprocessing((p) => ({ ...p, trainTestSplit: parseInt(e.target.value) }))
                        }
                        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-brand-blue"
                      />
                      <p className="text-xs text-brand-gray mt-2">
                        <strong>Why?</strong> Like studying for an exam. You study (Train) on 70% of the questions, then get tested (Test) on the unseen 30%.
                      </p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <DataTable
                      headers={dataTableHeaders}
                      rows={dataTableRows}
                      trainTestSplitRatio={preprocessing.trainTestSplit}
                    />
                    <div className="flex justify-center gap-8 mt-2 text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-blue-900/50 border border-blue-500/50"></div>
                        <span className="text-brand-gray">Training Set (The Study Material)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-900/50 border border-green-500/50"></div>
                        <span className="text-brand-gray">Testing Set (The Final Exam)</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={() => setCurrentStep(2)}
                      className="bg-brand-blue hover:bg-brand-blue/80 text-white font-bold py-2 px-6 rounded-lg transition-colors shadow-lg shadow-brand-blue/20"
                    >
                      Next: Train Model
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Train */}
              {currentStep === 2 && (
                <div className="text-center animate-fade-in max-w-2xl mx-auto py-10">
                  <h3 className="text-2xl font-bold mb-4 text-white">Step 3: Train Model</h3>

                  {!modelTrained ? (
                    <>
                      <p className="text-brand-gray mb-8 text-lg">
                        The Algorithm (Recipe) is currently processing the Training Data (Ingredients) to create the Model (Cake).
                      </p>
                      <div className="w-full bg-brand-gray-dark rounded-full h-4 mb-4 overflow-hidden border border-brand-gray-dark">
                        <div className="bg-brand-blue h-full animate-progress-indeterminate"></div>
                      </div>
                      <p className="text-sm text-brand-blue-light animate-pulse">Minimizing Error Functions...</p>
                    </>
                  ) : (
                    <div className="animate-scale-in">
                      <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-green-500/20">
                        <CheckCircleIcon className="w-10 h-10 text-white" />
                      </div>
                      <h4 className="text-2xl font-bold text-white mb-2">Training Complete!</h4>
                      <p className="text-brand-gray mb-8">
                        The model has learned the patterns. It has established rules (or mathematical formulas) that link the inputs to the outputs.
                      </p>
                      <button
                        onClick={() => setCurrentStep(3)}
                        className="bg-brand-blue hover:bg-brand-blue/80 text-white font-bold py-3 px-8 rounded-lg transition-colors shadow-lg"
                      >
                        Next: Evaluate Performance
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Step 4: Evaluate */}
              {currentStep === 3 && (
                <div className="animate-fade-in">
                  <h3 className="text-2xl font-bold mb-2 text-white">Step 4: Evaluate Model</h3>
                  <p className="text-brand-gray mb-8 max-w-3xl">
                    Now we give the model the "Final Exam" (The Test Set).
                    Since we already know the real answers for these rows, we can grade the model's performance.
                  </p>

                  {renderEvaluation()}

                  <div className="flex justify-end mt-8">
                    <button
                      onClick={() => setCurrentStep(4)}
                      className="bg-brand-blue hover:bg-brand-blue/80 text-white font-bold py-2 px-6 rounded-lg transition-colors shadow-lg"
                    >
                      Next: Make Predictions
                    </button>
                  </div>
                </div>
              )}

              {/* Step 5: Predict */}
              {currentStep === 4 && (
                <div className="animate-fade-in">
                  <h3 className="text-2xl font-bold mb-2 text-white">Step 5: Deployment & Prediction</h3>
                  <p className="text-brand-gray mb-8 max-w-3xl">
                    The goal of all this work is to handle <strong>new, future data</strong>.
                    We deploy the model to the real world to make decisions.
                  </p>

                  {renderPrediction()}

                  <div className="mt-12 text-center border-t border-brand-gray-dark pt-8">
                    <p className="text-brand-gray mb-4">Want to try a different task?</p>
                    <button
                      onClick={resetWorkflow}
                      className="bg-transparent border border-brand-gray hover:bg-brand-gray-dark text-white font-bold py-2 px-6 rounded-lg transition-colors"
                    >
                      Restart Simulation
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Module1;
