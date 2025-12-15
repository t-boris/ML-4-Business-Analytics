# ML for Business Analytics

An interactive educational web application for learning Machine Learning concepts through hands-on visualizations and real-world business analogies.

**[Live Demo](https://ml-4-business-analytics.web.app)**

## Overview

This project provides a comprehensive, module-based learning environment that teaches fundamental ML concepts to business professionals and students. Each module combines theory with interactive demonstrations, making abstract concepts tangible through visual feedback and real-time parameter manipulation.

## Features

- **4 Learning Modules** covering the full ML workflow
- **7 Interactive Demos** with real-time visualizations
- **Business-Focused Analogies** connecting ML to familiar concepts
- **Zero Dependencies on ML Libraries** - all algorithms implemented from scratch for educational clarity
- **Responsive Design** optimized for desktop and tablet

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.2.0 | UI Framework |
| TypeScript | 5.8.2 | Type Safety |
| Vite | 6.2.0 | Build Tool & Dev Server |
| Tailwind CSS | CDN | Styling |

## Project Structure

```
src/
├── components/
│   ├── common/          # Reusable UI components
│   │   ├── CodeBlock.tsx
│   │   ├── DefinitionCard.tsx
│   │   ├── ParameterSlider.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── ProsCons.tsx
│   │   └── SectionHeader.tsx
│   ├── demos/           # Interactive algorithm visualizations
│   │   ├── ConfusionMatrixInteractive.tsx
│   │   ├── DBSCANDemo.tsx
│   │   ├── DecisionTreeDemo.tsx
│   │   ├── KMeansDemo.tsx
│   │   ├── KNNDemo.tsx
│   │   ├── LinearRegressionDemo.tsx
│   │   └── SigmoidDemo.tsx
│   ├── modules/         # Main learning modules
│   │   ├── Module1.tsx  # ML Workflow
│   │   ├── Module2.tsx  # Regression
│   │   ├── Module3.tsx  # Classification
│   │   └── Module4.tsx  # Clustering
│   └── shared/          # Domain-specific components
│       ├── AlgorithmModelQuiz.tsx
│       ├── ConceptCard.tsx
│       ├── DataTable.tsx
│       ├── Icons.tsx
│       ├── PredictionCalculator.tsx
│       └── RegressionUseCases.tsx
├── hooks/               # Custom React hooks
│   ├── useDataPreprocessing.ts
│   └── useWorkflowState.ts
├── types/               # TypeScript definitions
│   ├── domain.ts        # Business domain types
│   └── visualization.ts # Visualization types
├── utils/               # Utility functions
│   ├── dataTransforms.ts
│   └── math.ts
├── constants/           # Application constants
├── App.tsx              # Root component
└── index.tsx            # Entry point
```

## Installation

```bash
# Clone the repository
git clone https://github.com/t-boris/ML-4-Business-Analytics.git
cd ML-4-Business-Analytics

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |

## Learning Modules

### Module 1: ML Workflow

**Topics Covered:**
- Algorithm vs Model distinction
- Supervised vs Unsupervised Learning
- The ML Pipeline: Data -> Preprocessing -> Training -> Evaluation
- Train/Test Split methodology

**Interactive Elements:**
- Workflow progress visualization
- Data preprocessing simulator
- Algorithm/Model matching quiz

---

### Module 2: Regression

**Topics Covered:**
- Simple Linear Regression (OLS)
- Multiple Linear Regression
- Decision Trees for Regression
- Model evaluation metrics (MSE, R-squared, MAE)

**Interactive Demos:**
- **Linear Regression Demo**: Adjust slope and intercept, visualize residuals
- **Decision Tree Demo**: Click to add splits, see predictions update

**Business Use Cases:**
- Sales forecasting
- Price optimization
- Demand prediction

---

### Module 3: Classification

**Topics Covered:**
- Logistic Regression
- K-Nearest Neighbors (KNN)
- Decision Trees for Classification
- Confusion Matrix interpretation
- Metrics: Accuracy, Precision, Recall, F1-Score

**Interactive Demos:**
- **Sigmoid Function Demo**: Visualize probability curves with adjustable parameters
- **KNN Demo**: See how K affects decision boundaries
- **Confusion Matrix Interactive**: Adjust threshold, watch metrics change

**Business Use Cases:**
- Customer churn prediction
- Fraud detection
- Lead scoring

---

### Module 4: Clustering

**Topics Covered:**
- Unsupervised Learning concepts
- K-Means algorithm
- DBSCAN algorithm
- Cluster evaluation (Elbow method, Silhouette score)

**Interactive Demos:**
- **K-Means Demo**: Watch centroid convergence step-by-step
- **DBSCAN Demo**: Adjust epsilon and minPts, observe cluster formation

**Business Use Cases:**
- Customer segmentation
- Market basket analysis
- Anomaly detection

---

## Interactive Demos

All demos feature:
- **Real-time visualization** of algorithm behavior
- **Adjustable parameters** with immediate visual feedback
- **Step-by-step animation** to understand algorithm flow
- **Educational annotations** explaining each step

### Demo Controls

| Demo | Key Parameters |
|------|----------------|
| Linear Regression | Slope, Intercept, Show/Hide Residuals |
| Decision Tree | Click to add splits |
| Sigmoid Function | Beta0 (intercept), Beta1 (slope) |
| KNN | K value, Click to add test points |
| Confusion Matrix | Classification threshold |
| K-Means | K clusters, Animation speed |
| DBSCAN | Epsilon radius, MinPts density |

## Architecture

### Design Principles

1. **Educational Clarity**: All algorithms implemented from scratch without external ML libraries
2. **Visual First**: Every concept has a corresponding visualization
3. **Business Context**: Examples use realistic business scenarios
4. **Progressive Disclosure**: Complexity increases gradually through modules

### State Management

- React's built-in `useState` and `useEffect` hooks
- Custom hooks for complex state logic:
  - `useWorkflowState`: Manages ML pipeline progression
  - `useDataPreprocessing`: Handles data transformation logic

### Type Safety

Full TypeScript coverage with domain-specific types:
- `TaskType`: Classification, Regression, Clustering
- `DataRow`: Business data structure
- `Point2D`, `ClusterablePoint`, `Centroid`: Visualization types

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-demo`
3. Make your changes
4. Run build to verify: `npm run build`
5. Submit a pull request

### Code Style

- Use TypeScript for all new files
- Follow existing component patterns
- Add JSDoc comments for complex functions
- Keep demos self-contained with clear educational value

## Deployment

This project is configured for Firebase Hosting with automatic CI/CD via GitHub Actions.

### Manual Deployment

```bash
# Build and deploy to production
npm run deploy

# Deploy to preview channel
npm run deploy:preview
```

### Automatic Deployment (CI/CD)

The GitHub Actions workflow automatically:
- **On push to `main`**: Deploys to production
- **On pull request**: Creates a preview deployment

### Setup Firebase Project

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Update `.firebaserc` with your project ID
3. For CI/CD, add `FIREBASE_SERVICE_ACCOUNT` secret to GitHub:
   - Go to Firebase Console > Project Settings > Service Accounts
   - Generate new private key
   - Add the JSON content as a GitHub repository secret

## License

MIT License - See LICENSE file for details

## Acknowledgments

- Inspired by business analytics curriculum needs
- Algorithm visualizations based on classic ML textbook examples
- Ocean/wave analogies for intuitive concept understanding
