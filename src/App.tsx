import React, { useState } from 'react';
import { Module1, Module2, Module3, Module4 } from './components/modules';

type ModuleType = 'module1' | 'module2' | 'module3' | 'module4';

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ModuleType>('module1');

  return (
    <div className="min-h-screen bg-brand-gray-darkest flex flex-col">
      <header className="bg-brand-gray-darker/80 backdrop-blur-sm sticky top-0 z-50 border-b border-brand-gray-dark">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">ML for Business Analytics</h1>
            <p className="text-xs text-brand-blue-light">Interactive Learning Environment</p>
          </div>

          <nav className="flex bg-brand-gray-dark rounded-lg p-1 overflow-x-auto max-w-full no-scrollbar">
            <button
              onClick={() => setActiveModule('module1')}
              className={`px-4 py-2 rounded-md text-sm font-bold transition-all whitespace-nowrap ${
                activeModule === 'module1'
                  ? 'bg-brand-blue text-white shadow-lg'
                  : 'text-brand-gray hover:text-white'
              }`}
            >
              Module 1: Workflow
            </button>
            <button
              onClick={() => setActiveModule('module2')}
              className={`px-4 py-2 rounded-md text-sm font-bold transition-all whitespace-nowrap ${
                activeModule === 'module2'
                  ? 'bg-brand-blue text-white shadow-lg'
                  : 'text-brand-gray hover:text-white'
              }`}
            >
              Module 2: Regression
            </button>
            <button
              onClick={() => setActiveModule('module3')}
              className={`px-4 py-2 rounded-md text-sm font-bold transition-all whitespace-nowrap ${
                activeModule === 'module3'
                  ? 'bg-brand-blue text-white shadow-lg'
                  : 'text-brand-gray hover:text-white'
              }`}
            >
              Module 3: Classification
            </button>
            <button
              onClick={() => setActiveModule('module4')}
              className={`px-4 py-2 rounded-md text-sm font-bold transition-all whitespace-nowrap ${
                activeModule === 'module4'
                  ? 'bg-brand-blue text-white shadow-lg'
                  : 'text-brand-gray hover:text-white'
              }`}
            >
              Module 4: Clustering
            </button>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow">
        {activeModule === 'module1' && <Module1 />}
        {activeModule === 'module2' && <Module2 />}
        {activeModule === 'module3' && <Module3 />}
        {activeModule === 'module4' && <Module4 />}
      </main>

      <footer className="bg-brand-gray-darker py-6 mt-auto">
        <div className="container mx-auto px-4 text-center text-brand-gray-dark text-sm">
          &copy; {new Date().getFullYear()} ML for Business Analytics. Interactive Educational Tool.
        </div>
      </footer>
    </div>
  );
};

export default App;
