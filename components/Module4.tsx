
import React from 'react';
import KMeansDemo from './KMeansDemo';
import DBSCANDemo from './DBSCANDemo';

const CodeBlock = ({ title, code }: { title: string, code: string }) => (
    <div className="bg-brand-gray-darker rounded-lg border border-brand-gray-dark overflow-hidden flex flex-col my-4 shadow-lg">
        <div className="bg-brand-gray-dark px-4 py-2 text-xs font-bold text-gray-300 border-b border-gray-700 flex justify-between items-center">
            <span>{title}</span>
            <span className="text-gray-500 font-mono">python</span>
        </div>
        <div className="p-4 overflow-x-auto bg-[#1e1e1e]">
             <pre className="text-sm font-mono text-green-300 whitespace-pre leading-relaxed">{code}</pre>
        </div>
    </div>
);

const ProsCons = ({ title, pros, cons }: { title: string, pros: string[], cons: string[] }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <div className="bg-green-900/20 p-5 rounded-lg border border-green-500/30">
            <strong className="text-green-400 block mb-3 text-sm uppercase tracking-wider flex items-center gap-2">
                ✅ When to use {title}
            </strong>
            <ul className="space-y-2 text-sm text-gray-300">
                {pros.map((p, i) => (
                    <li key={i} className="flex items-start gap-2">
                        <span className="text-green-500 mt-1">✓</span>
                        <span>{p}</span>
                    </li>
                ))}
            </ul>
        </div>
        <div className="bg-red-900/20 p-5 rounded-lg border border-red-500/30">
            <strong className="text-red-400 block mb-3 text-sm uppercase tracking-wider flex items-center gap-2">
                 🛑 When NOT to use {title}
            </strong>
            <ul className="space-y-2 text-sm text-gray-300">
                {cons.map((c, i) => (
                    <li key={i} className="flex items-start gap-2">
                        <span className="text-red-400 mt-1">✕</span>
                        <span>{c}</span>
                    </li>
                ))}
            </ul>
        </div>
    </div>
);

const Module4: React.FC = () => {
    return (
        <div className="space-y-20 animate-fade-in pb-20">
            {/* HEADER */}
            <section className="text-center max-w-4xl mx-auto">
                <h2 className="text-4xl font-bold text-white mb-6">Module 4: Clustering Algorithms</h2>
                <p className="text-xl text-brand-gray mb-8 leading-relaxed">
                    Welcome to <strong>Unsupervised Learning</strong>. Unlike classification, we don't have labeled answers. 
                    We are explorers looking for hidden structures, segments, and anomalies in the data using <strong>K-Means</strong> and <strong>DBSCAN</strong>.
                </p>
            </section>

            {/* PART 1: CLUSTERING VS CLASSIFICATION */}
            <section className="space-y-6">
                <div className="flex items-center gap-4">
                     <div className="bg-brand-blue h-8 w-1"></div>
                     <h3 className="text-2xl font-bold text-white">1. Clustering vs Classification</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-brand-gray-dark p-6 rounded-xl border border-gray-700">
                        <h4 className="text-brand-blue-light font-bold text-lg mb-4">Classification (Supervised)</h4>
                        <ul className="space-y-3 text-brand-gray text-sm">
                            <li className="flex items-start gap-2"><span>🎯</span> <span>Requires <strong>labeled</strong> data (e.g., "High Profit" vs "Low Profit").</span></li>
                            <li className="flex items-start gap-2"><span>📈</span> <span>Goal: Optimize Accuracy / Minimize Error.</span></li>
                            <li className="flex items-start gap-2"><span>✅</span> <span>We know the "Right Answer".</span></li>
                        </ul>
                    </div>
                    <div className="bg-brand-gray-dark p-6 rounded-xl border border-gray-700">
                        <h4 className="text-green-400 font-bold text-lg mb-4">Clustering (Unsupervised)</h4>
                         <ul className="space-y-3 text-brand-gray text-sm">
                            <li className="flex items-start gap-2"><span>🧩</span> <span>Works with <strong>unlabeled</strong> data.</span></li>
                            <li className="flex items-start gap-2"><span>🔍</span> <span>Goal: Find patterns or structure (Exploratory).</span></li>
                            <li className="flex items-start gap-2"><span>🤷</span> <span>Evaluation is subjective; based on business utility.</span></li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* PART 2: K-MEANS */}
            <section className="space-y-8">
                <div className="flex items-center gap-4">
                     <div className="bg-purple-500 h-8 w-1"></div>
                     <h3 className="text-2xl font-bold text-white">2. K-Means Algorithm</h3>
                </div>
                
                <div className="prose prose-invert text-brand-gray max-w-none">
                    <p>
                        K-Means is a <strong>Partition-based</strong> algorithm. It tries to split the data into <em>k</em> non-overlapping groups.
                        It works by finding the center (Centroid) of each group.
                    </p>
                    <div className="bg-brand-gray-dark p-4 rounded my-4 border border-gray-600">
                         <strong className="text-white block mb-2">The Algorithm Steps:</strong>
                         <ol className="list-decimal pl-5 space-y-1">
                             <li>Choose the number of clusters <strong>k</strong>.</li>
                             <li>Initialize <strong>k</strong> centroids randomly.</li>
                             <li>Assign every point to the <strong>nearest</strong> centroid.</li>
                             <li>Recalculate the centroid (move it to the average position of its points).</li>
                             <li>Repeat steps 3-4 until the centroids stop moving (Convergence).</li>
                         </ol>
                    </div>
                </div>

                <KMeansDemo />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
                    <div>
                        <h4 className="font-bold text-white mb-2">How to choose 'k'? (The Elbow Method)</h4>
                        <p className="text-sm text-brand-gray mb-4">
                            Since we don't have labels, we measure how "tight" the clusters are using <strong>Within-Cluster Sum of Squares (WCSS)</strong>.
                        </p>
                        <p className="text-sm text-brand-gray mb-4">
                            As <em>k</em> increases, error always goes down. We look for the "Elbow" — the point where adding more clusters gives diminishing returns.
                        </p>
                        {/* Static CSS Elbow Chart */}
                        <div className="h-60 bg-brand-gray-darker rounded border border-gray-700 relative p-4 flex items-end">
                            <div className="absolute left-10 top-10 w-2 h-2 bg-blue-500 rounded-full"></div>
                            <div className="absolute left-20 top-24 w-2 h-2 bg-blue-500 rounded-full"></div>
                            <div className="absolute left-32 top-32 w-2 h-2 bg-green-500 rounded-full ring-4 ring-green-500/30"></div> {/* Elbow */}
                            <div className="absolute left-44 top-36 w-2 h-2 bg-blue-500 rounded-full"></div>
                            <div className="absolute left-56 top-38 w-2 h-2 bg-blue-500 rounded-full"></div>
                            
                            {/* Connector Lines */}
                            <svg className="absolute inset-0 w-full h-full pointer-events-none">
                                <path d="M40,40 L80,96 L128,128 L176,144 L224,152" fill="none" stroke="#3b82f6" strokeWidth="2" />
                            </svg>

                            <div className="text-xs text-gray-500 absolute bottom-2 left-1/2 transform -translate-x-1/2">Number of Clusters (k)</div>
                            <div className="text-xs text-gray-500 absolute top-1/2 left-2 transform -rotate-90">Error (WCSS)</div>
                            
                            <div className="absolute left-36 top-24 text-green-400 text-xs font-bold">The Elbow (k=3)</div>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold text-white mb-2">Python Implementation</h4>
                        <CodeBlock 
                            title="K-Means with Scikit-Learn"
                            code={`from sklearn.cluster import KMeans

# 1. Initialize
# n_clusters = k
model = KMeans(n_clusters=3, random_state=42)

# 2. Fit to Data (No 'y' variable!)
model.fit(X_scaled)

# 3. Get Results
labels = model.labels_       # Cluster ID for each point
centers = model.cluster_centers_ # Coordinates of X's`}
                        />
                    </div>
                </div>

                {/* K-MEANS PROS & CONS */}
                <ProsCons 
                    title="K-Means"
                    pros={[
                        "You have a specific number of groups in mind (e.g., T-Shirt Sizes: S, M, L).",
                        "The data is globular (round clouds of points).",
                        "You need speed on large datasets (it's computationally efficient).",
                        "The clusters are of roughly equal size."
                    ]}
                    cons={[
                        "The data has outliers (they pull centroids away from the true center).",
                        "The clusters have weird shapes (e.g., crescents, rings).",
                        "You don't know 'k' beforehand.",
                        "Initial random placement can sometimes lead to bad results."
                    ]}
                />
            </section>

            {/* PART 3: DBSCAN */}
            <section className="space-y-8">
                 <div className="flex items-center gap-4">
                     <div className="bg-orange-500 h-8 w-1"></div>
                     <h3 className="text-2xl font-bold text-white">3. DBSCAN Algorithm</h3>
                </div>

                <div className="prose prose-invert text-brand-gray max-w-none">
                    <p>
                        K-Means has a flaw: it forces every point into a cluster (even outliers) and assumes clusters are round. 
                        <strong>DBSCAN</strong> (Density-Based Spatial Clustering of Applications with Noise) fixes this.
                    </p>
                    <p>
                        It groups points that are close together (high density) and marks points that are alone as <strong>Noise</strong>.
                    </p>
                </div>

                <DBSCANDemo />

                <div className="bg-brand-gray-dark p-6 rounded-xl border border-brand-gray-dark">
                    <h4 className="font-bold text-white mb-4">How DBSCAN is Different</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-brand-gray-darker p-4 rounded">
                            <strong className="text-purple-400 block mb-2">K-Means</strong>
                            <ul className="text-sm text-gray-400 space-y-1 list-disc pl-4">
                                <li>Must choose <strong>k</strong> beforehand.</li>
                                <li>Assume clusters are spherical/round.</li>
                                <li>Sensitive to outliers (they pull the centroid).</li>
                                <li>Fast and simple.</li>
                            </ul>
                        </div>
                        <div className="bg-brand-gray-darker p-4 rounded">
                            <strong className="text-orange-400 block mb-2">DBSCAN</strong>
                            <ul className="text-sm text-gray-400 space-y-1 list-disc pl-4">
                                <li>No need to specify number of clusters.</li>
                                <li>Can find weird shapes (moons, rings).</li>
                                <li><strong>Handles outliers</strong> (marks them as Noise).</li>
                                <li>Hard to choose Epsilon/MinPts.</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* NEW: PYTHON IMPLEMENTATION BLOCK FOR DBSCAN */}
                <div className="mt-8 border-l-4 border-yellow-500 pl-6">
                    <h4 className="text-xl font-bold text-white mb-2">🐍 Python Implementation: DBSCAN</h4>
                    <p className="text-brand-gray mb-4">
                        DBSCAN is also available in <code className="text-yellow-400">scikit-learn</code>. The key is finding the right <code>eps</code> (radius).
                    </p>
                    <CodeBlock 
                        title="DBSCAN with Scikit-Learn"
                        code={`from sklearn.cluster import DBSCAN

# 1. Initialize
# eps: The maximum distance between two samples for one to be considered as in the neighborhood of the other.
# min_samples: The number of samples (or total weight) in a neighborhood for a point to be considered as a core point.
db = DBSCAN(eps=0.5, min_samples=5)

# 2. Fit and Predict
# DBSCAN does not have a separate predict() method for new points.
labels = db.fit_predict(X_scaled)

# 3. Check Results
# -1 indicates Noise
n_clusters_ = len(set(labels)) - (1 if -1 in labels else 0)
n_noise_ = list(labels).count(-1)

print(f"Estimated number of clusters: {n_clusters_}")
print(f"Estimated number of noise points: {n_noise_}")`}
                    />
                </div>

                 {/* DBSCAN PROS & CONS */}
                 <ProsCons 
                    title="DBSCAN"
                    pros={[
                        "You don't know how many clusters to expect.",
                        "The data is messy and contains outliers/noise.",
                        "The clusters have arbitrary shapes (e.g., geographical roads, curved patterns).",
                        "You want to identify anomalies (the noise points)."
                    ]}
                    cons={[
                        "The clusters have varying densities (one dense blob, one sparse blob).",
                        "The data is high-dimensional (distance becomes meaningless - 'Curse of Dimensionality').",
                        "It is hard to choose the right Epsilon and MinPts parameters."
                    ]}
                />
            </section>

        </div>
    );
};

export default Module4;
        