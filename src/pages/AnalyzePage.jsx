import { useState } from 'react';
import { AlertTriangle, CheckCircle, Sparkles, RotateCcw, Info } from 'lucide-react';
import FileUploader from '../components/FileUploader';
import ConfidenceBar from '../components/ConfidenceBar';
import { getRandomMockResult, getDiseaseById } from '../data/diseases';

export default function AnalyzePage() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    if (!selectedFile) return;
    setAnalyzing(true);
    setResult(null);

    // Simulate CNN processing
    await new Promise(resolve => setTimeout(resolve, 2500));

    const mockResult = getRandomMockResult();
    setResult(mockResult);
    setAnalyzing(false);
  };

  const handleReset = () => {
    setSelectedFile(null);
    setResult(null);
    setAnalyzing(false);
  };

  const primaryDisease = result ? getDiseaseById(result.primaryDisease) : null;

  return (
    <main className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 animate-fade-in">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Upload & <span className="gradient-text">Analyze</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-xl mx-auto">
            Upload a clear photo of the skin condition and let our AI model analyze it for you.
          </p>
        </div>

        {/* Demo Badge */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-sm font-medium">
            <Info className="w-4 h-4" />
            Demo Mode — Results are simulated. No actual CNN model is connected.
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="animate-slide-up">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Step 1: Upload Image</h2>
              <FileUploader
                selectedFile={selectedFile}
                onFileSelect={setSelectedFile}
                onClear={() => { setSelectedFile(null); setResult(null); }}
              />

              {/* Analyze Button */}
              <div className="mt-6">
                <button
                  onClick={handleAnalyze}
                  disabled={!selectedFile || analyzing}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-primary-500 to-medical-500 text-white font-semibold text-lg shadow-md hover:shadow-lg hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-200"
                >
                  {analyzing ? (
                    <>
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-white rounded-full loading-dot" />
                        <span className="w-2 h-2 bg-white rounded-full loading-dot" />
                        <span className="w-2 h-2 bg-white rounded-full loading-dot" />
                      </div>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Analyze Image
                    </>
                  )}
                </button>
              </div>

              {result && (
                <button
                  onClick={handleReset}
                  className="w-full mt-3 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset & Try Again
                </button>
              )}
            </div>
          </div>

          {/* Results Section */}
          <div className="animate-slide-up" style={{ animationDelay: '0.15s' }}>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 min-h-[400px] flex flex-col">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Step 2: Results</h2>

              {!result && !analyzing && (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
                  <div className="w-20 h-20 rounded-2xl bg-gray-50 flex items-center justify-center mb-4">
                    <Sparkles className="w-10 h-10 text-gray-300" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-400 mb-2">No Results Yet</h3>
                  <p className="text-sm text-gray-400 max-w-xs">
                    Upload an image and click "Analyze" to see the AI prediction results here.
                  </p>
                </div>
              )}

              {analyzing && (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-12 animate-fade-in">
                  <div className="relative w-20 h-20 mb-6">
                    <div className="absolute inset-0 rounded-full border-4 border-gray-100" />
                    <div className="absolute inset-0 rounded-full border-4 border-t-primary-500 animate-spin" />
                    <div className="absolute inset-3 rounded-full bg-primary-50 flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-primary-500" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">Analyzing Image...</h3>
                  <p className="text-sm text-gray-500 max-w-xs">
                    Our CNN model is processing your image. This may take a moment.
                  </p>
                  <div className="mt-4 flex gap-1">
                    <span className="w-2 h-2 bg-primary-400 rounded-full loading-dot" />
                    <span className="w-2 h-2 bg-primary-400 rounded-full loading-dot" />
                    <span className="w-2 h-2 bg-primary-400 rounded-full loading-dot" />
                  </div>
                </div>
              )}

              {result && primaryDisease && (
                <div className="flex-1 animate-scale-in space-y-5">
                  {/* Primary Result */}
                  <div className="p-5 rounded-xl border-2 border-primary-100 bg-primary-50/30">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ backgroundColor: primaryDisease.bgColor }}>
                        {primaryDisease.icon}
                      </div>
                      <div>
                        <div className="text-xs font-medium text-primary-600 uppercase tracking-wide">Predicted Condition</div>
                        <h3 className="text-xl font-bold text-gray-900">{primaryDisease.name}</h3>
                      </div>
                      <CheckCircle className="w-6 h-6 text-success ml-auto" />
                    </div>
                    <ConfidenceBar
                      label="Confidence"
                      percentage={result.confidence}
                      size="large"
                    />
                  </div>

                  {/* Description */}
                  <div className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                    <p className="text-sm text-gray-600 leading-relaxed">{primaryDisease.shortDescription}</p>
                  </div>

                  {/* Differential Diagnosis */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Other Possibilities</h4>
                    <div className="space-y-3">
                      {result.differentials.map((diff, i) => {
                        const diffDisease = getDiseaseById(diff.disease);
                        return (
                          <ConfidenceBar
                            key={diff.disease}
                            label={diffDisease?.name || diff.disease}
                            percentage={diff.confidence}
                            size="small"
                            delay={300 + i * 200}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* Disclaimer */}
                  <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-bold text-amber-800 mb-1">Important Disclaimer</h4>
                        <p className="text-xs text-amber-700 leading-relaxed">
                          This is <strong>not a medical diagnosis</strong>. This tool is for educational and demonstration purposes only. 
                          Please consult a qualified dermatologist or healthcare professional for accurate diagnosis and treatment.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
