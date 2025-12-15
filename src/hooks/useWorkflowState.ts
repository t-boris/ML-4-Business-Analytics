import { useState, useEffect, useCallback } from 'react';
import { TaskType, PreprocessingSteps } from '../types';

interface UseWorkflowStateResult {
  task: TaskType | null;
  currentStep: number;
  modelTrained: boolean;
  preprocessing: PreprocessingSteps;
  setTask: (task: TaskType | null) => void;
  setCurrentStep: (step: number) => void;
  setModelTrained: (trained: boolean) => void;
  setPreprocessing: React.Dispatch<React.SetStateAction<PreprocessingSteps>>;
  startWorkflow: (task: TaskType) => void;
  resetWorkflow: () => void;
}

const initialPreprocessing: PreprocessingSteps = {
  reduceCardinality: false,
  oneHotEncode: false,
  standardize: false,
  trainTestSplit: 70,
};

export const useWorkflowState = (): UseWorkflowStateResult => {
  const [task, setTask] = useState<TaskType | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [modelTrained, setModelTrained] = useState(false);
  const [preprocessing, setPreprocessing] =
    useState<PreprocessingSteps>(initialPreprocessing);

  const resetWorkflow = useCallback(() => {
    setTask(null);
    setCurrentStep(0);
    setModelTrained(false);
    setPreprocessing(initialPreprocessing);
  }, []);

  const startWorkflow = useCallback((selectedTask: TaskType) => {
    setTask(selectedTask);
    setCurrentStep(1);
  }, []);

  // Simulate model training
  useEffect(() => {
    if (currentStep === 2 && !modelTrained) {
      const timer = setTimeout(() => {
        setModelTrained(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [currentStep, modelTrained]);

  return {
    task,
    currentStep,
    modelTrained,
    preprocessing,
    setTask,
    setCurrentStep,
    setModelTrained,
    setPreprocessing,
    startWorkflow,
    resetWorkflow,
  };
};

export default useWorkflowState;
