import { Brain, Database, Target, BarChart3, Code, Cpu, TrendingUp, Award } from 'lucide-react';
import PipelineVisual from '../components/PipelineVisual';
import ConfidenceBar from '../components/ConfidenceBar';
import { modelStats } from '../data/diseases';

export default function AboutModelPage() {
  return (
    <main className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-200 text-primary-700 text-sm font-medium mb-6">
            <Brain className="w-4 h-4" />
            Machine Learning
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            About the <span className="gradient-text">CNN Model</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Learn how our Convolutional Neural Network analyzes skin images to detect diseases.
          </p>
        </div>

        {/* What is CNN */}
        <section className="mb-16 animate-slide-up">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="p-8 lg:p-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                  What is a <span className="gradient-text">CNN</span>?
                </h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  A <strong>Convolutional Neural Network (CNN)</strong> is a type of deep learning algorithm specifically designed for analyzing visual data like images. 
                  Think of it as a digital brain that has been trained to "see" patterns in images.
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Just like a dermatologist learns to identify skin conditions through years of studying thousands of cases, 
                  our CNN has been trained on over <strong>10,000 dermatoscopic images</strong> to recognize visual patterns associated with different skin diseases.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  The network uses multiple layers of mathematical filters (convolutions) that progressively extract features — 
                  from simple edges and textures to complex patterns like lesion shapes and color distributions.
                </p>
              </div>
              <div className="bg-gradient-to-br from-primary-50 to-medical-50 p-8 lg:p-12 flex items-center justify-center">
                <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
                  {[
                    { icon: Cpu, label: 'Neural Network', desc: 'Multi-layer architecture' },
                    { icon: Target, label: 'Pattern Detection', desc: 'Feature extraction' },
                    { icon: TrendingUp, label: 'Deep Learning', desc: 'Self-improving model' },
                    { icon: Award, label: 'High Accuracy', desc: '85%+ on test data' },
                  ].map((item, i) => (
                    <div key={i} className="bg-white/80 rounded-xl p-4 text-center card-hover shadow-sm">
                      <item.icon className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                      <div className="text-xs font-bold text-gray-900">{item.label}</div>
                      <div className="text-[11px] text-gray-500">{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pipeline */}
        <section className="mb-16 animate-slide-up" style={{ animationDelay: '0.15s' }}>
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Analysis <span className="gradient-text">Pipeline</span>
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Here's how your image flows through the CNN model, from input to prediction.
            </p>
          </div>
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 lg:p-10">
            <PipelineVisual />
          </div>
        </section>

        {/* Dataset & Stats */}
        <section className="mb-16">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Dataset */}
            <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-medical-400 to-medical-600 flex items-center justify-center shadow-md">
                    <Database className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Training Dataset</h3>
                    <p className="text-sm text-gray-500">HAM10000</p>
                  </div>
                </div>

                <p className="text-gray-600 leading-relaxed mb-6">
                  The model was trained on the <strong>HAM10000</strong> ("Human Against Machine with 10000 training images") dataset — 
                  a large collection of multi-source dermatoscopic images of common pigmented skin lesions.
                </p>

                <div className="space-y-4">
                  {[
                    { label: 'Total Images', value: modelStats.datasetSize },
                    { label: 'Disease Categories', value: modelStats.classes },
                    { label: 'Training Epochs', value: modelStats.epochs },
                    { label: 'Architecture', value: modelStats.architecture },
                    { label: 'Framework', value: modelStats.framework },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                      <span className="text-sm text-gray-600">{item.label}</span>
                      <span className="text-sm font-semibold text-gray-900">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Model Performance */}
            <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-success to-emerald-600 flex items-center justify-center shadow-md">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Model Performance</h3>
                    <p className="text-sm text-gray-500">Evaluation Metrics</p>
                  </div>
                </div>

                <p className="text-gray-600 leading-relaxed mb-6">
                  The model's performance was evaluated on a held-out test set. Here are the key metrics:
                </p>

                <div className="space-y-5">
                  <ConfidenceBar label="Accuracy" percentage={modelStats.accuracy} delay={0} />
                  <ConfidenceBar label="Precision" percentage={modelStats.precision} delay={200} />
                  <ConfidenceBar label="Recall" percentage={modelStats.recall} delay={400} />
                  <ConfidenceBar label="F1 Score" percentage={modelStats.f1Score} delay={600} />
                </div>

                <div className="mt-6 p-4 rounded-xl bg-primary-50/50 border border-primary-100">
                  <p className="text-xs text-primary-700 leading-relaxed">
                    <strong>Note:</strong> These are sample metrics for demonstration. Actual model performance will vary based on the trained model and evaluation dataset.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="animate-slide-up" style={{ animationDelay: '0.35s' }}>
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 lg:p-12 text-white">
            <div className="flex items-center gap-3 mb-8">
              <Code className="w-8 h-8 text-primary-400" />
              <h3 className="text-2xl font-bold">Tech Stack</h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { name: 'TensorFlow', desc: 'Deep Learning Framework', icon: '🧠' },
                { name: 'Keras', desc: 'High-level Neural Net API', icon: '⚡' },
                { name: 'Python', desc: 'Core Programming Language', icon: '🐍' },
                { name: 'FastAPI', desc: 'Backend API (Planned)', icon: '🚀' },
              ].map((tech, i) => (
                <div key={i} className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10 card-hover">
                  <span className="text-3xl mb-3 block">{tech.icon}</span>
                  <h4 className="font-bold text-white mb-1">{tech.name}</h4>
                  <p className="text-sm text-gray-400">{tech.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
