import { useState } from 'react';
import { Shield, AlertTriangle, ChevronDown, MapPin, Mail, Phone } from 'lucide-react';
import ContactForm from '../components/ContactForm';

const faqs = [
  {
    question: 'Is this tool a replacement for a doctor?',
    answer: 'Absolutely not. DermAI is an educational demonstration tool that showcases AI capabilities in dermatology. It does not provide medical diagnoses. Always consult a qualified healthcare professional for any skin concerns.'
  },
  {
    question: 'How accurate is the AI model?',
    answer: 'The demonstration model shows ~85% accuracy on test data from the HAM10000 dataset. However, AI accuracy can vary significantly based on image quality, lighting conditions, and the specific condition. Real-world performance may differ from test metrics.'
  },
  {
    question: 'Is my uploaded image stored or shared?',
    answer: 'In this demo version, images are processed entirely in your browser and are never uploaded to any server. No data is collected, stored, or shared. When the backend is integrated, privacy policies will be clearly communicated.'
  },
  {
    question: 'Can I use this for any skin condition?',
    answer: 'The model is trained to identify only 7 specific skin conditions: Melanoma, Eczema, Psoriasis, Acne, Rosacea, Basal Cell Carcinoma, and Dermatofibroma. It cannot identify other conditions.'
  }
];

function FAQItem({ faq, isOpen, onToggle }) {
  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden bg-white">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="text-sm font-semibold text-gray-900 pr-4">{faq.question}</span>
        <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-48' : 'max-h-0'}`}>
        <div className="px-5 pb-5">
          <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 animate-fade-in">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Contact & <span className="gradient-text">Disclaimer</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have questions or feedback? Reach out to us. Please also review our medical disclaimer below.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact Form */}
          <div className="animate-slide-up">
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Get in Touch</h2>
              <p className="text-gray-600 mb-6">We'd love to hear from you. Fill out the form below.</p>
              <ContactForm />
            </div>

            {/* Contact Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
              {[
                { icon: Mail, label: 'Email', value: 'hello@dermai.demo', color: 'text-primary-600' },
                { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567', color: 'text-medical-600' },
                { icon: MapPin, label: 'Location', value: 'San Francisco, CA', color: 'text-purple-600' },
              ].map((info, i) => (
                <div key={i} className="bg-white rounded-xl border border-gray-100 p-4 text-center card-hover shadow-sm">
                  <info.icon className={`w-5 h-5 ${info.color} mx-auto mb-2`} />
                  <div className="text-xs text-gray-500 mb-0.5">{info.label}</div>
                  <div className="text-sm font-medium text-gray-900">{info.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Disclaimer & FAQ */}
          <div className="space-y-8 animate-slide-up" style={{ animationDelay: '0.15s' }}>
            {/* Medical Disclaimer */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-red-500" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Medical Disclaimer</h2>
              </div>
              
              <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
                <p>
                  <strong className="text-gray-800">DermAI</strong> is an educational and demonstration application that showcases the capabilities 
                  of Convolutional Neural Networks (CNNs) in the field of dermatology. It is <strong>not</strong> a medical device, 
                  diagnostic tool, or healthcare service.
                </p>
                <div className="p-4 rounded-xl bg-red-50/50 border border-red-100">
                  <div className="flex gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <p className="text-red-700">
                      <strong>This application does not provide medical advice, diagnosis, or treatment.</strong> The results generated 
                      are simulated and should never be used for clinical decision-making.
                    </p>
                  </div>
                </div>
                <p>
                  By using this application, you acknowledge that:
                </p>
                <ul className="space-y-2 ml-4">
                  {[
                    'Results are for demonstration purposes only and are not clinically validated',
                    'You should always consult a qualified dermatologist for skin concerns',
                    'No patient data is collected, stored, or processed',
                    'The developers are not liable for any actions taken based on the results',
                    'This is a frontend-only prototype — no actual AI model is connected'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* UI Demo Badge */}
              <div className="mt-6 p-4 rounded-xl bg-coral/5 border border-coral/20 flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-coral animate-pulse shrink-0" />
                <p className="text-sm font-semibold text-coral">
                  Frontend Only / UI Demo — Backend CNN model integration will be done separately via FastAPI
                </p>
              </div>
            </div>

            {/* FAQ */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <FAQItem
                    key={i}
                    faq={faq}
                    isOpen={openFaq === i}
                    onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
