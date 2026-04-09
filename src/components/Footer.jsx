import { Link } from 'react-router-dom';
import { Activity, Heart, Globe, Mail, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Top accent border */}
      <div className="h-1 bg-gradient-to-r from-primary-500 via-medical-500 to-primary-500" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-medical-500 flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">DermAI</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              AI-powered skin disease detection using Convolutional Neural Networks. Helping identify 7 common skin conditions.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-coral/10 border border-coral/30 text-coral text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-coral animate-pulse" />
              Frontend Only / UI Demo
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: 'Home' },
                { to: '/analyze', label: 'Upload & Analyze' },
                { to: '/about', label: 'About the Model' },
                { to: '/diseases', label: 'Diseases Info' },
                { to: '/contact', label: 'Contact Us' },
              ].map(link => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-gray-400 hover:text-primary-400 transition-colors flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3 h-3" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Diseases */}
          <div>
            <h4 className="text-white font-semibold mb-4">Detectable Diseases</h4>
            <ul className="space-y-2.5">
              {['Melanoma', 'Eczema', 'Psoriasis', 'Acne', 'Rosacea', 'Basal Cell Carcinoma', 'Dermatofibroma'].map(d => (
                <li key={d} className="text-sm text-gray-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                  {d}
                </li>
              ))}
            </ul>
          </div>

          {/* Disclaimer */}
          <div>
            <h4 className="text-white font-semibold mb-4">Medical Disclaimer</h4>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              This tool is for educational and demonstration purposes only. It does <strong className="text-gray-300">not</strong> provide medical diagnoses.
            </p>
            <p className="text-sm text-gray-400 leading-relaxed">
              Always consult a qualified healthcare professional for medical advice.
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} DermAI. All rights reserved. Built with{' '}
            <Heart className="inline w-3.5 h-3.5 text-red-500 fill-red-500" /> for healthcare.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-gray-500 hover:text-primary-400 transition-colors">
              <Globe className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-500 hover:text-primary-400 transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
