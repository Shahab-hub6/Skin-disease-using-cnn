import { Link } from 'react-router-dom';
import { ArrowRight, Scan, BookOpen, ShieldCheck } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import DiseaseCard from '../components/DiseaseCard';
import { diseases } from '../data/diseases';

export default function HomePage() {
  return (
    <main>
      <HeroSection />

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How <span className="gradient-text">DermAI</span> Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our AI-powered system uses deep learning to analyze skin images and provide instant preliminary assessments.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Scan,
                title: 'Upload & Scan',
                description: 'Simply upload a clear photo of the affected skin area. Our system processes it instantly.',
                color: 'from-primary-400 to-primary-600',
              },
              {
                icon: BookOpen,
                title: 'AI Analysis',
                description: 'Our CNN model, trained on 10,000+ dermatology images, analyzes patterns and features.',
                color: 'from-medical-400 to-medical-600',
              },
              {
                icon: ShieldCheck,
                title: 'Get Results',
                description: 'Receive detailed results with confidence scores, disease info, and recommended next steps.',
                color: 'from-purple-400 to-purple-600',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="card-hover bg-white rounded-2xl border border-gray-100 p-8 shadow-sm text-center animate-slide-up"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mx-auto mb-5 shadow-lg`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Diseases Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              7 Detectable <span className="gradient-text">Skin Diseases</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our model is trained to identify these common dermatological conditions with high accuracy.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {diseases.map((disease, i) => (
              <div
                key={disease.id}
                className="animate-slide-up"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <DiseaseCard disease={disease} variant="compact" />
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/diseases"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-gray-200 text-gray-700 font-medium hover:bg-primary-50 hover:border-primary-200 hover:text-primary-700 transition-all group"
            >
              View All Disease Details
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 via-primary-700 to-medical-700 relative overflow-hidden">
        {/* Decorative */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Try AI Skin Analysis?
          </h2>
          <p className="text-lg text-primary-100 mb-10 max-w-xl mx-auto">
            Upload an image now and get instant results. No sign-up required — it's free and private.
          </p>
          <Link
            to="/analyze"
            className="inline-flex items-center gap-3 px-10 py-4 rounded-2xl bg-white text-primary-700 font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
          >
            Start Analysis
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </main>
  );
}
