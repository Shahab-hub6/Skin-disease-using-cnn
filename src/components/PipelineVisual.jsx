import { ImageIcon, Settings, Layers, GitBranch, BarChart3, ArrowRight } from 'lucide-react';

const stages = [
  {
    icon: ImageIcon,
    title: 'Input Image',
    description: 'Upload skin lesion photo',
    color: 'from-blue-400 to-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    icon: Settings,
    title: 'Preprocessing',
    description: 'Resize, normalize, augment',
    color: 'from-purple-400 to-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    icon: Layers,
    title: 'Conv Layers',
    description: 'Feature extraction via filters',
    color: 'from-primary-400 to-primary-600',
    bgColor: 'bg-primary-50',
  },
  {
    icon: GitBranch,
    title: 'Pooling',
    description: 'Dimensionality reduction',
    color: 'from-amber-400 to-amber-600',
    bgColor: 'bg-amber-50',
  },
  {
    icon: Layers,
    title: 'Dense Layers',
    description: 'Classification neurons',
    color: 'from-rose-400 to-rose-600',
    bgColor: 'bg-rose-50',
  },
  {
    icon: BarChart3,
    title: 'Output',
    description: '7 disease probabilities',
    color: 'from-success to-emerald-600',
    bgColor: 'bg-green-50',
  },
];

export default function PipelineVisual() {
  return (
    <div className="w-full">
      {/* Desktop: horizontal */}
      <div className="hidden lg:flex items-center justify-center gap-2">
        {stages.map((stage, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="card-hover flex flex-col items-center p-5 rounded-2xl bg-white border border-gray-100 shadow-sm w-40 text-center">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stage.color} flex items-center justify-center mb-3 shadow-md`}>
                <stage.icon className="w-7 h-7 text-white" />
              </div>
              <h4 className="text-sm font-bold text-gray-900 mb-1">{stage.title}</h4>
              <p className="text-xs text-gray-500">{stage.description}</p>
            </div>
            {i < stages.length - 1 && (
              <ArrowRight className="w-5 h-5 text-primary-400 shrink-0" />
            )}
          </div>
        ))}
      </div>

      {/* Mobile: vertical */}
      <div className="lg:hidden space-y-3">
        {stages.map((stage, i) => (
          <div key={i} className="relative">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-white border border-gray-100 shadow-sm card-hover">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stage.color} flex items-center justify-center shrink-0 shadow-md`}>
                <stage.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">{stage.title}</h4>
                <p className="text-xs text-gray-500">{stage.description}</p>
              </div>
              <span className="ml-auto text-xs font-mono text-gray-300">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            {i < stages.length - 1 && (
              <div className="flex justify-center py-1">
                <div className="w-0.5 h-4 bg-primary-200 rounded-full" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
