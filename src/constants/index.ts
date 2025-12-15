import { Concept, DataRow, Analogy, WorkflowStep } from '../types';

export const KEY_CONCEPTS: Concept[] = [
  {
    term: 'Algorithm vs. Model',
    definition:
      'An algorithm is the procedure, while a model is the output of running the algorithm on data. It contains the learned patterns.',
    analogy: 'Algorithm = Recipe. Model = The finished cake.',
    icon: 'algorithm',
  },
  {
    term: 'Machine Learning vs. Statistics',
    definition:
      'ML often prioritizes predictive accuracy, while statistics often focuses on inference and understanding relationships.',
    analogy: 'ML = "Can we predict it?". Statistics = "Why does it happen?".',
    icon: 'ml',
  },
  {
    term: 'Supervised vs. Unsupervised Learning',
    definition:
      'Supervised learning uses labeled data (with a known target) to make predictions. Unsupervised learning finds patterns in unlabeled data.',
    analogy:
      'Supervised = Learning with an answer key. Unsupervised = Finding groups without labels.',
    icon: 'supervised',
  },
  {
    term: 'Train/Test Split',
    definition:
      'The practice of splitting data into a training set to build the model and a test set to evaluate its performance on unseen data.',
    analogy:
      'Like studying for an exam (training) and then taking the exam (testing).',
    icon: 'split',
  },
];

export const REGRESSION_CONCEPTS: Concept[] = [
  {
    term: 'Dependent Variable (DV)',
    definition: 'The target number we want to predict (e.g., Total Revenue).',
    analogy: 'The "Effect" in Cause & Effect.',
    icon: 'supervised',
  },
  {
    term: 'Independent Variable (IV)',
    definition:
      'The factors used to make the prediction (e.g., Fuel Sales, Location).',
    analogy: 'The "Cause" or "Ingredients".',
    icon: 'ml',
  },
  {
    term: 'Ordinary Least Squares (OLS)',
    definition:
      'The method used in Linear Regression to find the line that minimizes the sum of squared errors (difference between predicted and actual).',
    analogy:
      'Drawing a line that is, on average, as close to every dot as possible.',
    icon: 'stats',
  },
  {
    term: 'Adjusted R-squared',
    definition:
      'A version of R-squared that penalizes the model for adding useless variables.',
    analogy:
      "Like a teacher grading an essay: making it longer (more variables) doesn't improve your score if you are just rambling.",
    icon: 'stats',
  },
  {
    term: 'Multiple Regression',
    definition:
      'A linear model that uses multiple independent variables to predict one dependent variable.',
    analogy: 'Predicting a house price based on size AND location AND age.',
    icon: 'model',
  },
  {
    term: 'Decision Tree Splitting',
    definition:
      'The process of dividing data into two groups to minimize the error (MSE) in each group.',
    analogy: 'Playing "20 Questions" to narrow down the answer.',
    icon: 'split',
  },
  {
    term: 'Overfitting',
    definition:
      'When a model learns the "noise" (random details) instead of the "signal" (trend), performing poorly on new data.',
    analogy:
      'Memorizing the answers to a specific practice test instead of learning the subject.',
    icon: 'algorithm',
  },
];

export const MOCK_DATA: DataRow[] = [
  {
    id: 1,
    location: 'New York',
    parent_name: 'Electronics',
    cost: 120.5,
    units_sold: 10,
    gross_profit: 79.5,
    margin_above_median: 1,
  },
  {
    id: 2,
    location: 'Chicago',
    parent_name: 'Groceries',
    cost: 35.1,
    units_sold: 50,
    gross_profit: 15.4,
    margin_above_median: 0,
  },
  {
    id: 3,
    location: 'San Francisco',
    parent_name: 'Apparel',
    cost: 75.0,
    units_sold: 15,
    gross_profit: 45.0,
    margin_above_median: 1,
  },
  {
    id: 4,
    location: 'New York',
    parent_name: 'Home Goods',
    cost: 210.0,
    units_sold: 5,
    gross_profit: 90.0,
    margin_above_median: 1,
  },
  {
    id: 5,
    location: 'Chicago',
    parent_name: 'Electronics',
    cost: 85.75,
    units_sold: 20,
    gross_profit: 44.25,
    margin_above_median: 1,
  },
  {
    id: 6,
    location: 'Miami',
    parent_name: 'Groceries',
    cost: 42.8,
    units_sold: 40,
    gross_profit: 18.2,
    margin_above_median: 0,
  },
  {
    id: 7,
    location: 'Boston',
    parent_name: 'Books',
    cost: 15.99,
    units_sold: 30,
    gross_profit: 9.01,
    margin_above_median: 0,
  },
  {
    id: 8,
    location: 'San Francisco',
    parent_name: 'Electronics',
    cost: 150.25,
    units_sold: 8,
    gross_profit: 69.75,
    margin_above_median: 1,
  },
  {
    id: 9,
    location: 'New York',
    parent_name: 'Apparel',
    cost: 55.5,
    units_sold: 25,
    gross_profit: 34.5,
    margin_above_median: 1,
  },
  {
    id: 10,
    location: 'Miami',
    parent_name: 'Toys',
    cost: 25.0,
    units_sold: 60,
    gross_profit: 15.0,
    margin_above_median: 0,
  },
  {
    id: 11,
    location: 'Boston',
    parent_name: 'Tools',
    cost: 65.0,
    units_sold: 12,
    gross_profit: 25.0,
    margin_above_median: 0,
  },
  {
    id: 12,
    location: 'Chicago',
    parent_name: 'Home Goods',
    cost: 180.0,
    units_sold: 7,
    gross_profit: 80.0,
    margin_above_median: 1,
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    title: 'Choose Business Problem',
    description: 'Define what you want to predict or discover.',
  },
  {
    title: 'Preprocess Data',
    description: 'Clean, transform, and prepare data for the algorithm.',
  },
  {
    title: 'Train Model',
    description: 'Fit the algorithm to the prepared training data.',
  },
  {
    title: 'Evaluate Model',
    description: "Assess the model's performance on unseen test data.",
  },
  {
    title: 'Make Predictions',
    description: 'Use the trained model on new data to get insights.',
  },
];

export const ANALOGIES: Analogy[] = [
  {
    pair: ['Recipe', 'Cake'],
    correctMapping: { Recipe: 'Algorithm', Cake: 'Model' },
    explanation:
      'A recipe (algorithm) provides the step-by-step instructions, while the finished cake (model) is the result of following those instructions with specific ingredients (data).',
  },
  {
    pair: ['Blueprint', 'House'],
    correctMapping: { Blueprint: 'Algorithm', House: 'Model' },
    explanation:
      'The blueprint (algorithm) is the design and plan, whereas the actual house (model) is the structure built from that plan using materials (data).',
  },
  {
    pair: ['Training Regimen', "Athlete's Skill"],
    correctMapping: { 'Training Regimen': 'Algorithm', "Athlete's Skill": 'Model' },
    explanation:
      "A training regimen (algorithm) is the process of exercises and drills. The athlete's learned skill (model) is the outcome of that training.",
  },
];
