import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Zap, Brain } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 animated-gradient" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary-300/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-medical-300/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-200/10 rounded-full blur-3xl" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'radial-gradient(circle, #0d9488 1px, transparent 1px)',
        backgroundSize: '30px 30px'
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-sm border border-primary-200/50 text-sm text-primary-700 font-medium mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              Frontend Demo — CNN Model
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              AI-Powered{' '}
              <span className="gradient-text">Skin Disease</span>{' '}
              Detection
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-8 max-w-xl">
              Upload an image of a skin condition and let our CNN-powered AI analyze it instantly. 
              Detect <strong>7 common skin diseases</strong> with detailed confidence scores and information.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                to="/analyze"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-primary-500 to-medical-500 text-white font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 group"
              >
                Upload Image
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-200 text-gray-700 font-semibold text-lg hover:bg-white hover:shadow-md transition-all duration-300"
              >
                Learn More
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8">
              {[
                { value: '7', label: 'Diseases Detected' },
                { value: '85%+', label: 'Model Accuracy' },
                { value: '10K+', label: 'Training Images' },
              ].map((stat, i) => (
                <div key={i} className="animate-slide-up" style={{ animationDelay: `${0.2 + i * 0.1}s` }}>
                  <div className="text-2xl sm:text-3xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right visual */}
          <div className="hidden lg:flex justify-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              {/* Main card */}
              <div className="w-80 h-96 rounded-3xl bg-white/80 backdrop-blur-xl border border-white/50 shadow-2xl p-8 flex flex-col items-center justify-center animate-pulse-glow">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary-100 to-medical-100 flex items-center justify-center mb-6">
                  <Brain className="w-12 h-12 text-primary-600" />
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">CNN Analysis</h3>
                  <p className="text-sm text-gray-500 mb-6">Deep learning powered skin analysis</p>
                  
                  {/* Fake confidence bars */}
                  <div className="w-full space-y-3">
                    {[
                      { label: 'Melanoma', width: '87%', color: 'bg-red-400' },
                      { label: 'Eczema', width: '8%', color: 'bg-yellow-400' },
                      { label: 'Psoriasis', width: '3%', color: 'bg-blue-400' },
                    ].map((bar, i) => (
                      <div key={i}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-gray-600">{bar.label}</span>
                          <span className="text-gray-400">{bar.width}</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${bar.color} rounded-full animate-progress`}
                            style={{ width: bar.width, animationDelay: `${0.5 + i * 0.3}s` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 px-4 py-2 rounded-xl bg-white shadow-lg border border-gray-100 animate-float">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm font-semibold text-gray-700">Fast Analysis</span>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 px-4 py-2 rounded-xl bg-white shadow-lg border border-gray-100 animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-success" />
                  <span className="text-sm font-semibold text-gray-700">Secure & Private</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
