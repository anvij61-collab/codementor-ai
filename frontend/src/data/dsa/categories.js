import { L } from './text'

export const DSA_CATEGORIES = [
  {
    id: 'foundation',
    order: 1,
    name: L('Foundation', 'नींव', 'Foundation'),
    description: L(
      'Build the mental models every later topic depends on.',
      'वे आधारभूत विचार जिन पर बाकी सभी विषय टिके हैं।',
      'Woh basics jin par baaki saare topics depend karte hain.',
    ),
  },
  {
    id: 'arrays-strings',
    order: 2,
    name: L('Arrays and Strings', 'ऐरे और स्ट्रिंग', 'Arrays aur Strings'),
    description: L(
      'Linear data, windows, prefixes, and hashing patterns.',
      'रेखीय डेटा, विंडो, प्रीफ़िक्स और हैशिंग पैटर्न।',
      'Linear data, windows, prefix aur hashing patterns.',
    ),
  },
  {
    id: 'searching-sorting',
    order: 3,
    name: L('Searching and Sorting', 'खोज और सॉर्टिंग', 'Searching aur Sorting'),
    description: L(
      'Find values quickly and put sequences in order.',
      'मान जल्दी खोजें और क्रम में लगाएँ।',
      'Values jaldi dhundo aur sequences ko order mein lao.',
    ),
  },
  {
    id: 'data-structures',
    order: 4,
    name: L('Data Structures', 'डेटा संरचनाएँ', 'Data Structures'),
    description: L(
      'Store and connect data so algorithms stay efficient.',
      'डेटा ऐसे रखें कि एल्गोरिद्म तेज़ रहें।',
      'Data aise store karo ki algorithms efficient rahein.',
    ),
  },
  {
    id: 'algorithmic-techniques',
    order: 5,
    name: L('Algorithmic Techniques', 'एल्गोरिद्म तकनीकें', 'Algorithmic Techniques'),
    description: L(
      'Reusable problem-solving strategies used in interviews.',
      'साक्षात्कार में काम आने वाली समस्या-समाधान विधियाँ।',
      'Interview mein kaam aane wali problem-solving techniques.',
    ),
  },
]

export const DSA_CATEGORY_MAP = Object.fromEntries(DSA_CATEGORIES.map((category) => [category.id, category]))
