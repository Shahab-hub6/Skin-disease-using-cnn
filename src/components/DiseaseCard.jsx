import { AlertTriangle } from 'lucide-react';

export default function DiseaseCard({ disease, variant = 'compact', onClick }) {
  const isDetailed = variant === 'detailed';

  return (
    <div
      onClick={onClick}
      className={`card-hover rounded-2xl bg-white border border-gray-100 overflow-hidden ${
        onClick ? 'cursor-pointer' : ''
      } ${isDetailed ? 'shadow-md' : 'shadow-sm'}`}
    >
      {/* Image placeholder */}
      <div
        className="h-40 sm:h-48 flex items-center justify-center relative"
        style={{ backgroundColor: disease.bgColor }}
      >
        <span className="text-5xl sm:text-6xl">{disease.icon}</span>
        {/* Risk badge */}
        <div
          className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold text-white shadow-sm"
          style={{ backgroundColor: disease.riskColor }}
        >
          {disease.riskLevel} Risk
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-2" style={{ color: disease.color }}>
          {disease.name}
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed mb-4">
          {disease.shortDescription}
        </p>

        {isDetailed && (
          <>
            {/* Symptoms */}
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-gray-800 mb-2">Common Symptoms</h4>
              <ul className="space-y-1.5">
                {disease.symptoms.map((symptom, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: disease.color }} />
                    {symptom}
                  </li>
                ))}
              </ul>
            </div>

            {/* When to see a doctor */}
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-amber-800 mb-1">When to See a Doctor</h4>
                  <p className="text-xs text-amber-700 leading-relaxed">{disease.whenToSeeDoctor}</p>
                </div>
              </div>
            </div>

            {/* Prevalence */}
            {disease.prevalence && (
              <div className="mt-3 px-3 py-2 rounded-lg bg-gray-50 text-xs text-gray-500">
                📊 {disease.prevalence}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
