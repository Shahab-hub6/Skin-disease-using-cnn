export const diseases = [
  {
    id: 'melanoma',
    name: 'Melanoma',
    icon: '🔬',
    color: '#1e293b',
    bgColor: '#f8fafc',
    riskLevel: 'High',
    riskColor: '#ef4444',
    shortDescription: 'A serious form of skin cancer that develops from melanocytes, the cells that give skin its color.',
    fullDescription: 'Melanoma is the most dangerous type of skin cancer. It develops in the cells (melanocytes) that produce melanin — the pigment that gives your skin its color. Melanoma can also form in your eyes and, rarely, inside your body.',
    symptoms: [
      'Asymmetrical mole or spot',
      'Irregular, ragged borders on a mole',
      'Uneven color (brown, black, pink, red, white, or blue)',
      'Diameter larger than 6mm (pencil eraser size)',
      'Evolving — changing in size, shape, or color'
    ],
    whenToSeeDoctor: 'See a dermatologist immediately if you notice any new or changing moles, especially those with irregular borders, multiple colors, or that bleed.',
    prevalence: '~1% of skin cancers but causes most skin cancer deaths'
  },
  {
    id: 'eczema',
    name: 'Eczema',
    icon: '🩹',
    color: '#0369a1',
    bgColor: '#f0f9ff',
    riskLevel: 'Moderate',
    riskColor: '#f59e0b',
    shortDescription: 'A chronic condition causing inflamed, itchy, cracked, and rough patches on the skin.',
    fullDescription: 'Eczema (atopic dermatitis) is a condition that causes dry, itchy, and inflamed skin. It\'s common in young children but can occur at any age. It is chronic and tends to flare periodically.',
    symptoms: [
      'Dry, cracked skin',
      'Intense itching, especially at night',
      'Red to brownish-gray patches',
      'Small, raised bumps that may leak fluid',
      'Thickened, scaly skin from scratching'
    ],
    whenToSeeDoctor: 'See a doctor if itching affects your sleep or daily activities, skin becomes painful, or you suspect an infection (red streaks, pus, yellow scabs).',
    prevalence: 'Affects up to 20% of children and 3% of adults'
  },
  {
    id: 'psoriasis',
    name: 'Psoriasis',
    icon: '🧬',
    color: '#7c3aed',
    bgColor: '#f5f3ff',
    riskLevel: 'Moderate',
    riskColor: '#f59e0b',
    shortDescription: 'An autoimmune disease causing rapid skin cell buildup, leading to scaling on the skin\'s surface.',
    fullDescription: 'Psoriasis is a chronic autoimmune condition that speeds up the growth cycle of skin cells. This causes cells to build up rapidly on the surface of the skin, forming scales and red patches that can be itchy and sometimes painful.',
    symptoms: [
      'Red patches covered with thick, silvery scales',
      'Dry, cracked skin that may bleed',
      'Itching, burning, or soreness',
      'Thickened or ridged nails',
      'Swollen and stiff joints (psoriatic arthritis)'
    ],
    whenToSeeDoctor: 'Consult a dermatologist if symptoms are severe, widespread, not responding to over-the-counter treatments, or if you experience joint pain.',
    prevalence: 'Affects about 2-3% of the global population'
  },
  {
    id: 'acne',
    name: 'Acne',
    icon: '💊',
    color: '#dc2626',
    bgColor: '#fef2f2',
    riskLevel: 'Low',
    riskColor: '#22c55e',
    shortDescription: 'A common skin condition that occurs when hair follicles become clogged with oil and dead skin cells.',
    fullDescription: 'Acne vulgaris is the most common skin condition, affecting nearly 85% of people at some point. It occurs when the pores of your skin become blocked with oil, dead skin, or bacteria. It most commonly appears on the face, chest, and back.',
    symptoms: [
      'Whiteheads (closed clogged pores)',
      'Blackheads (open clogged pores)',
      'Tender red bumps (papules)',
      'Pimples with pus at the tip (pustules)',
      'Large, painful lumps under the skin (cystic lesions)'
    ],
    whenToSeeDoctor: 'See a dermatologist if over-the-counter treatments don\'t work after several weeks, acne is severe or widespread, or it\'s causing scarring or emotional distress.',
    prevalence: 'Affects ~85% of young adults aged 12-24'
  },
  {
    id: 'rosacea',
    name: 'Rosacea',
    icon: '🌡️',
    color: '#e11d48',
    bgColor: '#fff1f2',
    riskLevel: 'Low',
    riskColor: '#22c55e',
    shortDescription: 'A chronic skin condition causing redness and visible blood vessels on the face.',
    fullDescription: 'Rosacea is a common skin condition that causes flushing or long-term redness on the face. It may also produce small, pus-filled bumps. Signs and symptoms may flare up for weeks to months and then go away for a while.',
    symptoms: [
      'Facial redness and flushing',
      'Visible broken blood vessels',
      'Swollen, red bumps resembling acne',
      'Eye irritation (ocular rosacea)',
      'Enlarged nose (rhinophyma) in severe cases'
    ],
    whenToSeeDoctor: 'See a dermatologist if you experience persistent facial redness, especially if your eyes are affected or if the condition worsens over time.',
    prevalence: 'Affects ~5% of the global population, more common in fair-skinned individuals'
  },
  {
    id: 'basal-cell-carcinoma',
    name: 'Basal Cell Carcinoma',
    icon: '🔍',
    color: '#b91c1c',
    bgColor: '#fef2f2',
    riskLevel: 'High',
    riskColor: '#ef4444',
    shortDescription: 'The most common form of skin cancer, arising from basal cells in the deepest layer of the epidermis.',
    fullDescription: 'Basal cell carcinoma (BCC) is the most common form of cancer worldwide. It arises from abnormal, uncontrolled growth of basal cells in the skin. It rarely spreads to other parts of the body but can be locally destructive if not treated.',
    symptoms: [
      'Pearly or waxy bump on skin',
      'Flat, flesh-colored or brown scar-like lesion',
      'Bleeding or scabbing sore that heals and returns',
      'Translucent bump with visible blood vessels',
      'Open sore that doesn\'t heal within a few weeks'
    ],
    whenToSeeDoctor: 'See a dermatologist immediately if you notice any new skin growth, a sore that doesn\'t heal, or changes in an existing lesion, especially after significant sun exposure history.',
    prevalence: 'Most common skin cancer — ~3.6 million cases diagnosed annually in the US'
  },
  {
    id: 'dermatofibroma',
    name: 'Dermatofibroma',
    icon: '🔵',
    color: '#4338ca',
    bgColor: '#eef2ff',
    riskLevel: 'Low',
    riskColor: '#22c55e',
    shortDescription: 'A common, harmless skin growth that usually appears as a firm, round bump on the legs.',
    fullDescription: 'Dermatofibroma is a common benign (non-cancerous) skin growth. These small, hard bumps are typically found on the lower legs, though they can appear anywhere on the body. They are harmless and usually don\'t require treatment.',
    symptoms: [
      'Small, firm, raised bump (usually < 1cm)',
      'Brownish to reddish-brown color',
      'May feel like a hard lump under the skin',
      'Dimples inward when pinched ("dimple sign")',
      'Usually painless but may be tender or itchy'
    ],
    whenToSeeDoctor: 'See a doctor if the growth changes in size, color, or shape, becomes painful, or if you want it removed for cosmetic reasons.',
    prevalence: 'Very common — benign growth, more frequent in women'
  }
];

export const mockResults = [
  {
    primaryDisease: 'melanoma',
    confidence: 87.3,
    differentials: [
      { disease: 'basal-cell-carcinoma', confidence: 8.2 },
      { disease: 'dermatofibroma', confidence: 3.1 },
      { disease: 'acne', confidence: 1.4 }
    ]
  },
  {
    primaryDisease: 'eczema',
    confidence: 92.1,
    differentials: [
      { disease: 'psoriasis', confidence: 4.8 },
      { disease: 'rosacea', confidence: 2.1 },
      { disease: 'acne', confidence: 1.0 }
    ]
  },
  {
    primaryDisease: 'psoriasis',
    confidence: 78.5,
    differentials: [
      { disease: 'eczema', confidence: 12.4 },
      { disease: 'rosacea', confidence: 5.9 },
      { disease: 'dermatofibroma', confidence: 3.2 }
    ]
  },
  {
    primaryDisease: 'acne',
    confidence: 94.7,
    differentials: [
      { disease: 'rosacea', confidence: 3.2 },
      { disease: 'eczema', confidence: 1.5 },
      { disease: 'psoriasis', confidence: 0.6 }
    ]
  },
  {
    primaryDisease: 'rosacea',
    confidence: 83.9,
    differentials: [
      { disease: 'acne', confidence: 9.4 },
      { disease: 'eczema', confidence: 4.3 },
      { disease: 'psoriasis', confidence: 2.4 }
    ]
  },
  {
    primaryDisease: 'basal-cell-carcinoma',
    confidence: 76.2,
    differentials: [
      { disease: 'melanoma', confidence: 14.1 },
      { disease: 'dermatofibroma', confidence: 6.8 },
      { disease: 'acne', confidence: 2.9 }
    ]
  },
  {
    primaryDisease: 'dermatofibroma',
    confidence: 89.6,
    differentials: [
      { disease: 'melanoma', confidence: 5.7 },
      { disease: 'basal-cell-carcinoma', confidence: 3.2 },
      { disease: 'eczema', confidence: 1.5 }
    ]
  }
];

export const modelStats = {
  accuracy: 85.4,
  precision: 83.7,
  recall: 82.1,
  f1Score: 82.9,
  datasetSize: '10,015',
  datasetName: 'HAM10000',
  classes: 7,
  epochs: 50,
  architecture: 'Convolutional Neural Network (CNN)',
  framework: 'TensorFlow / Keras'
};

export function getRandomMockResult() {
  return mockResults[Math.floor(Math.random() * mockResults.length)];
}

export function getDiseaseById(id) {
  return diseases.find(d => d.id === id);
}
