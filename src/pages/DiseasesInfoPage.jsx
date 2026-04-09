import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import DiseaseCard from '../components/DiseaseCard';
import { diseases } from '../data/diseases';

export default function DiseasesInfoPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [riskFilter, setRiskFilter] = useState('all');

  const filteredDiseases = diseases.filter(d => {
    const matchesSearch = d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.symptoms.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesRisk = riskFilter === 'all' || d.riskLevel.toLowerCase() === riskFilter;
    return matchesSearch && matchesRisk;
  });

  return (
    <main className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Skin <span className="gradient-text">Diseases</span> Information
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Detailed information about the 7 skin conditions our AI model can detect, including symptoms and when to seek medical attention.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10 animate-slide-up">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search diseases, symptoms..."
              className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 transition-all shadow-sm"
              id="disease-search"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <div className="flex rounded-xl border border-gray-200 bg-white overflow-hidden shadow-sm">
              {[
                { value: 'all', label: 'All' },
                { value: 'high', label: 'High Risk' },
                { value: 'moderate', label: 'Moderate' },
                { value: 'low', label: 'Low Risk' },
              ].map(filter => (
                <button
                  key={filter.value}
                  onClick={() => setRiskFilter(filter.value)}
                  className={`px-4 py-2.5 text-sm font-medium transition-colors ${
                    riskFilter === filter.value
                      ? 'bg-primary-500 text-white'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-6 text-sm text-gray-500">
          Showing {filteredDiseases.length} of {diseases.length} diseases
        </div>

        {/* Disease Cards Grid */}
        {filteredDiseases.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredDiseases.map((disease, i) => (
              <div
                key={disease.id}
                className="animate-slide-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <DiseaseCard disease={disease} variant="detailed" />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-20 h-20 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-gray-300" />
            </div>
            <h3 className="text-lg font-semibold text-gray-400 mb-2">No diseases found</h3>
            <p className="text-sm text-gray-400">Try adjusting your search or filter criteria.</p>
          </div>
        )}

        {/* Bottom disclaimer */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
          <p className="text-sm text-gray-500 text-center leading-relaxed">
            <strong className="text-gray-700">⚕️ Medical Disclaimer:</strong> The information provided on this page is for educational purposes only 
            and should not be used for self-diagnosis or as a substitute for professional medical advice. 
            Always consult a qualified healthcare provider for proper diagnosis and treatment.
          </p>
        </div>
      </div>
    </main>
  );
}
