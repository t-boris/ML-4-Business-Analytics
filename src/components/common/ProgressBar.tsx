import React from 'react';
import { CheckCircleIcon } from '../shared/Icons';
import { WorkflowStep } from '../../types';

interface ProgressBarProps {
  steps: WorkflowStep[];
  currentStep: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ steps, currentStep }) => (
  <div className="w-full px-4 sm:px-0">
    <div className="relative">
      <div className="absolute top-1/2 left-0 w-full h-0.5 bg-brand-gray-dark" aria-hidden="true" />
      <div
        className="absolute top-1/2 left-0 h-0.5 bg-brand-blue transition-all duration-500"
        style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
      />
      <ul className="relative flex justify-between w-full">
        {steps.map((step, index) => (
          <li key={step.title} className="text-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto transition-colors duration-500 z-10 relative ${
                currentStep >= index ? 'bg-brand-blue' : 'bg-brand-gray-dark'
              }`}
            >
              {currentStep > index ? (
                <CheckCircleIcon className="w-5 h-5 text-white" />
              ) : (
                <span className="text-xs font-bold">{index + 1}</span>
              )}
            </div>
            <span
              className={`text-xs mt-2 block font-medium ${
                currentStep >= index ? 'text-white' : 'text-brand-gray'
              }`}
            >
              {step.title}
            </span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default ProgressBar;
