import { L } from '../text'

export const arraysStringsTopics = [
  {
    id: 'arrays',
    categoryId: 'arrays-strings',
    difficulty: 'beginner',
    estimatedMinutes: 75,
    name: L('Arrays', 'ऐरे', 'Arrays'),
    description: L(
      'A contiguous list of values you can index in O(1). Inserting or deleting in the middle usually costs O(n).',
      'सतत मानों की सूची जिनका इंडेक्स O(1) में मिलता है। बीच में डालना या हटाना अक्सर O(n) है।',
      'Continuous values ki list jinka index O(1) mein milta hai. Beech mein insert/delete aksar O(n) hota hai.',
    ),
    prerequisites: ['time-complexity'],
    concepts: [
      {
        id: 'arr-index',
        title: L('Random access', 'रैंडम एक्सेस', 'Random access'),
        summary: L(
          'Index i is address + i * size. That is why lookups are constant time.',
          'इंडेक्स i = आधार पता + i × आकार। इसलिए लुकअप स्थिर समय है।',
          'Index i = base address + i * size. Isliye lookup constant time hai.',
        ),
      },
      {
        id: 'arr-shift',
        title: L('Shifting costs', 'शिफ़्ट की लागत', 'Shifting cost'),
        summary: L(
          'To insert at index i you move later elements right. Deleting moves them left.',
          'इंडेक्स i पर डालने के लिए बाद के तत्व दाएँ सरकते हैं। हटाने पर बाएँ।',
          'Index i par insert karne ke liye baad ke elements right shift hote hain. Delete par left.',
        ),
      },
      {
        id: 'arr-traverse',
        title: L('Traversal patterns', 'ट्रैवर्सल पैटर्न', 'Traversal patterns'),
        summary: L(
          'Left-to-right, reverse, and two-index scans are the building blocks of later patterns.',
          'बाएँ-से-दाएँ, उलटा, और दो-इंडेक्स स्कैन बाद के पैटर्न की नींव हैं।',
          'Left-to-right, reverse, aur two-index scans baad ke patterns ki buniyad hain.',
        ),
      },
    ],
    algorithms: [
      {
        id: 'arr-max',
        name: L('Running maximum', 'चलता हुआ अधिकतम', 'Running maximum'),
        idea: L(
          'Keep a best-so-far while you walk the array once. One pass, constant extra space.',
          'एक बार घूमते हुए अब-तक-सबसे-अच्छा रखें। एक पास, स्थिर अतिरिक्त स्थान।',
          'Ek baar ghoomte hue best-so-far rakho. One pass, constant extra space.',
        ),
        time: 'O(n)',
        space: 'O(1)',
      },
      {
        id: 'arr-reverse',
        name: L('In-place reverse', 'जगह पर उलटा', 'In-place reverse'),
        idea: L(
          'Swap the first and last indexes, then move inward until they meet.',
          'पहले और आखिरी इंडेक्स बदलें, फिर अंदर की ओर बढ़ें जब तक मिलें।',
          'Pehle aur last index swap karo, phir andar move karo jab tak mil jaayein.',
        ),
        time: 'O(n)',
        space: 'O(1)',
      },
    ],
    questions: [
      {
        id: 'arr-q1',
        difficulty: 'easy',
        title: L('Second largest', 'दूसरा सबसे बड़ा', 'Second largest'),
        prompt: L(
          'Find the second-largest distinct value in one pass. What do you store besides the max?',
          'एक पास में दूसरा सबसे बड़ा अलग मान खोजें। अधिकतम के अलावा क्या रखेंगे?',
          'Ek pass mein second-largest distinct value dhundo. Max ke alawa kya store karoge?',
        ),
      },
      {
        id: 'arr-q2',
        difficulty: 'easy',
        title: L('Move zeros', 'शून्य हटाकर पीछे', 'Zeros peeche karo'),
        prompt: L(
          'Push all zeros to the end while keeping the order of non-zeros. Extra array is allowed first, then try in-place.',
          'सभी शून्य अंत में ले जाएँ, बाकी क्रम वही रहे। पहले अतिरिक्त ऐरे, फिर जगह पर सोचें।',
          'Saare zeros end par le jao, baaki order same rahe. Pehle extra array, phir in-place socho.',
        ),
      },
      {
        id: 'arr-q3',
        difficulty: 'medium',
        title: L('Rotate right by k', 'दाएँ k घुमाएँ', 'Right rotate by k'),
        prompt: L(
          'Rotate the array right by k steps. Explain the three-reverse trick.',
          'ऐरे को दाएँ k कदम घुमाएँ। तीन बार उल्टा करने की तरकीब समझाएँ।',
          'Array ko right k steps rotate karo. Teen reverse wali trick explain karo.',
        ),
      },
      {
        id: 'arr-q4',
        difficulty: 'medium',
        title: L('Missing number 1..n', '1 से n में गायब संख्या', '1 se n mein missing number'),
        prompt: L(
          'An array holds n-1 distinct numbers from 1 to n. How do you find the missing one in O(n) time and O(1) extra space?',
          'ऐरे में 1 से n तक की n-1 अलग संख्याएँ हैं। गायब संख्या O(n) समय और O(1) स्थान में कैसे?',
          'Array mein 1 se n tak ki n-1 distinct numbers hain. Missing number O(n) time aur O(1) space mein kaise?',
        ),
      },
    ],
  },
  {
    id: 'strings',
    categoryId: 'arrays-strings',
    difficulty: 'beginner',
    estimatedMinutes: 70,
    name: L('Strings', 'स्ट्रिंग', 'Strings'),
    description: L(
      'Strings are arrays of characters. Extra care is needed for case, Unicode, and immutable copies in some languages.',
      'स्ट्रिंग अक्षरों की ऐरे है। केस, यूनिकोड और कुछ भाषाओं में अपरिवर्तनीय कॉपी का ध्यान रखें।',
      'Strings characters ki array hain. Case, Unicode aur kuch languages mein immutable copies ka dhyan rakho.',
    ),
    prerequisites: ['arrays'],
    concepts: [
      {
        id: 'str-immut',
        title: L('Immutability', 'अपरिवर्तनीयता', 'Immutability'),
        summary: L(
          'In languages like Java and Python, concatenating in a loop can copy the string many times. Prefer a builder or list join.',
          'जावा और पायथन में लूप में जोड़ने से कई कॉपी बन सकती हैं। बिल्डर या जॉइन बेहतर है।',
          'Java aur Python mein loop mein jodne se kai copies ban sakti hain. Builder ya join better hai.',
        ),
      },
      {
        id: 'str-freq',
        title: L('Frequency maps', 'आवृत्ति मानचित्र', 'Frequency maps'),
        summary: L(
          'Count characters to test anagrams, palindromes, and unique windows.',
          'अक्षर गिनकर एनाग्राम, पैलिंड्रोम और विंडो जाँचें।',
          'Characters ginkar anagrams, palindromes aur windows check karo.',
        ),
      },
      {
        id: 'str-two',
        title: L('Two indexes on text', 'पाठ पर दो इंडेक्स', 'Text par do indexes'),
        summary: L(
          'Palindrome checks and in-place reversals use left and right pointers on the same string.',
          'पैलिंड्रोम और उलटा करने में बाएँ-दाएँ पॉइंटर एक ही स्ट्रिंग पर चलते हैं।',
          'Palindrome aur reverse mein left-right pointers ek hi string par chalte hain.',
        ),
      },
    ],
    algorithms: [
      {
        id: 'str-pal',
        name: L('Palindrome scan', 'पैलिंड्रोम स्कैन', 'Palindrome scan'),
        idea: L(
          'Compare characters from both ends. Skip ignored characters if the problem asks for alphanumeric only.',
          'दोनों सिरों से अक्षर मिलाएँ। अगर केवल अक्षर-अंक चाहिए तो बाकी छोड़ें।',
          'Dono ends se characters compare karo. Agar sirf alphanumeric chahiye to baaki skip karo.',
        ),
        time: 'O(n)',
        space: 'O(1)',
      },
      {
        id: 'str-anagram',
        name: L('Anagram count', 'एनाग्राम गिनती', 'Anagram count'),
        idea: L(
          'Count letters of s. Subtract letters of t. All counts must land at zero.',
          's के अक्षर गिनें, t घटाएँ। सभी गिनती शून्य होनी चाहिए।',
          's ke letters gino, t subtract karo. Saari counts zero honi chahiye.',
        ),
        time: 'O(n)',
        space: 'O(1) for a-z',
      },
    ],
    questions: [
      {
        id: 'str-q1',
        difficulty: 'easy',
        title: L('Count vowels', 'स्वर गिनें', 'Vowels gino'),
        prompt: L(
          'Count vowels in a string. Decide whether y counts, and ignore case.',
          'स्ट्रिंग में स्वर गिनें। y गिनेगा या नहीं तय करें, केस नज़रअंदाज़ करें।',
          'String mein vowels gino. y count hoga ya nahi decide karo, case ignore karo.',
        ),
      },
      {
        id: 'str-q2',
        difficulty: 'easy',
        title: L('Valid palindrome', 'मान्य पैलिंड्रोम', 'Valid palindrome'),
        prompt: L(
          'Check palindrome after keeping only letters and digits, case-insensitive.',
          'केवल अक्षर और अंक रखकर, केस न देखकर पैलिंड्रोम जाँचें।',
          'Sirf letters aur digits rakhkar, case ignore karke palindrome check karo.',
        ),
      },
      {
        id: 'str-q3',
        difficulty: 'medium',
        title: L('First unique character', 'पहला अद्वितीय अक्षर', 'Pehla unique character'),
        prompt: L(
          'Return the first character that appears once. Two passes with a count map is enough.',
          'पहला अक्षर लौटाएँ जो एक बार आए। गिनती मानचित्र से दो पास काफी हैं।',
          'Woh pehla character return karo jo ek baar aaye. Count map se do passes kaafi hain.',
        ),
      },
      {
        id: 'str-q4',
        difficulty: 'medium',
        title: L('Compress repeats', 'दोहराव संक्षिप्त करें', 'Repeats compress karo'),
        prompt: L(
          'Replace runs like aaabbc with a3b2c1. When is the compressed form actually shorter?',
          'aaabbc जैसी श्रृंखला को a3b2c1 बनाएँ। संक्षिप्त रूप कब सच में छोटा होता है?',
          'aaabbc jaise runs ko a3b2c1 banao. Compressed form kab sach mein chhoti hoti hai?',
        ),
      },
    ],
  },
  {
    id: 'two-pointers',
    categoryId: 'arrays-strings',
    difficulty: 'intermediate',
    estimatedMinutes: 80,
    name: L('Two Pointers', 'दो पॉइंटर', 'Two Pointers'),
    description: L(
      'Walk a sorted array or a string with two indexes that move toward a goal instead of using nested loops.',
      'क्रमबद्ध ऐरे या स्ट्रिंग पर दो इंडेक्स लक्ष्य की ओर बढ़ाएँ, नेस्टेड लूप की जगह।',
      'Sorted array ya string par do indexes goal ki taraf move karo, nested loops ki jagah.',
    ),
    prerequisites: ['arrays', 'strings'],
    concepts: [
      {
        id: 'tp-opposite',
        title: L('Opposite ends', 'विपरीत सिरे', 'Opposite ends'),
        summary: L(
          'Start at 0 and n-1. Move the side that cannot be part of a better pair.',
          '0 और n-1 से शुरू करें। जिस तरफ बेहतर जोड़ी नहीं बन सकती, उसे हटाएँ।',
          '0 aur n-1 se start karo. Jo side better pair nahi bana sakti, use hatao.',
        ),
      },
      {
        id: 'tp-same',
        title: L('Same direction', 'एक दिशा', 'Same direction'),
        summary: L(
          'A slow index writes a compact result while a fast index reads the raw array.',
          'धीमा इंडेक्स साफ़ परिणाम लिखता है, तेज़ इंडेक्स कच्चा डेटा पढ़ता है।',
          'Slow index saaf result likhta hai, fast index raw data padhta hai.',
        ),
      },
      {
        id: 'tp-sorted',
        title: L('Why sorting helps', 'सॉर्ट क्यों मदद करता है', 'Sorting kyun madad karti hai'),
        summary: L(
          'On a sorted array you know whether to increase the left or decrease the right to move the sum.',
          'क्रमबद्ध ऐरे पर योग बढ़ाने के लिए बायाँ बढ़ाएँ या दायाँ घटाएँ, यह पता होता है।',
          'Sorted array par sum badhane ke liye left badhao ya right ghatao, yeh pata hota hai.',
        ),
      },
    ],
    algorithms: [
      {
        id: 'tp-pair-sum',
        name: L('Pair with target sum', 'लक्ष्य योग वाला जोड़ा', 'Target sum wala pair'),
        idea: L(
          'If nums[L] + nums[R] is too small, L++. If too big, R--. Works on a sorted array.',
          'अगर योग छोटा है तो L++। बड़ा है तो R--। क्रमबद्ध ऐरे पर चलता है।',
          'Agar sum chhota hai to L++. Bada hai to R--. Sorted array par chalta hai.',
        ),
        time: 'O(n) after sort',
        space: 'O(1)',
      },
      {
        id: 'tp-remove',
        name: L('Remove duplicates in place', 'जगह पर डुप्लिकेट हटाना', 'In-place duplicates hatana'),
        idea: L(
          'Slow writes unique values. Fast scans ahead. Overwrite when a new unique appears.',
          'धीमा अद्वितीय मान लिखता है, तेज़ आगे स्कैन करता है। नया अद्वितीय आने पर ओवरराइट।',
          'Slow unique values likhta hai, fast aage scan karta hai. Naya unique aaye to overwrite.',
        ),
        time: 'O(n)',
        space: 'O(1)',
      },
    ],
    questions: [
      {
        id: 'tp-q1',
        difficulty: 'easy',
        title: L('Pair exists?', 'जोड़ा मौजूद है?', 'Pair exist karta hai?'),
        prompt: L(
          'Sorted array and a target. Return whether two values add to the target using two pointers.',
          'क्रमबद्ध ऐरे और लक्ष्य। दो पॉइंटर से बताएँ कि दो मान जोड़कर लक्ष्य बनता है या नहीं।',
          'Sorted array aur target. Two pointers se batao ki do values milkar target banate hain ya nahi.',
        ),
      },
      {
        id: 'tp-q2',
        difficulty: 'easy',
        title: L('Merge two sorted arrays', 'दो क्रमबद्ध ऐरे मिलाएँ', 'Do sorted arrays merge karo'),
        prompt: L(
          'Use a pointer on each array to merge into a new sorted array.',
          'हर ऐरे पर एक पॉइंटर रखकर नई क्रमबद्ध ऐरे बनाएँ।',
          'Har array par ek pointer rakhkar nayi sorted array banao.',
        ),
      },
      {
        id: 'tp-q3',
        difficulty: 'medium',
        title: L('Container with most water', 'सबसे अधिक पानी', 'Sabse zyada paani'),
        prompt: L(
          'Heights on a line. Area is min(height[L], height[R]) * (R-L). Which pointer should move and why?',
          'ऊँचाई की रेखा। क्षेत्रफल min(h[L], h[R]) × (R-L)। कौन सा पॉइंटर हटे और क्यों?',
          'Heights ki line. Area min(h[L], h[R]) * (R-L). Kaun sa pointer move kare aur kyun?',
        ),
      },
      {
        id: 'tp-q4',
        difficulty: 'medium',
        title: L('Three sum sketch', 'तीन योग का खाका', 'Three sum ka khaka'),
        prompt: L(
          'After sorting, fix one value and two-pointer the rest. How do you skip duplicates?',
          'सॉर्ट के बाद एक मान स्थिर करें और बाकी पर दो पॉइंटर चलाएँ। डुप्लिकेट कैसे छोड़ें?',
          'Sort ke baad ek value fix karo aur baaki par two pointers chalao. Duplicates kaise skip karoge?',
        ),
      },
    ],
  },
  {
    id: 'sliding-window',
    categoryId: 'arrays-strings',
    difficulty: 'intermediate',
    estimatedMinutes: 85,
    name: L('Sliding Window', 'स्लाइडिंग विंडो', 'Sliding Window'),
    description: L(
      'Maintain a contiguous segment that grows and shrinks as you scan. Useful for subarrays and substrings.',
      'स्कैन करते हुए एक सतत खंड बढ़ाएँ-घटाएँ। सब-ऐरे और सबस्ट्रिंग के लिए उपयोगी।',
      'Scan karte hue ek continuous segment badhao-ghatao. Subarrays aur substrings ke liye useful.',
    ),
    prerequisites: ['arrays', 'two-pointers'],
    concepts: [
      {
        id: 'sw-fixed',
        title: L('Fixed size', 'स्थिर आकार', 'Fixed size'),
        summary: L(
          'Window length k stays constant. Add the incoming value and drop the outgoing value.',
          'लंबाई k स्थिर रहती है। आने वाला जोड़ें, जाने वाला हटाएँ।',
          'Length k constant rehti hai. Aane wali value add karo, jaane wali hatao.',
        ),
      },
      {
        id: 'sw-variable',
        title: L('Variable size', 'परिवर्तनीय आकार', 'Variable size'),
        summary: L(
          'Expand right until a constraint breaks, then shrink left until it holds again.',
          'बाएँ तब तक बढ़ाएँ जब बाधा टूटे, फिर दाएँ से सिकोड़ें जब तक ठीक हो।',
          'Right tab tak expand karo jab constraint toote, phir left shrink karo jab tak theek ho.',
        ),
      },
      {
        id: 'sw-state',
        title: L('Window state', 'विंडो की स्थिति', 'Window ki state'),
        summary: L(
          'Keep sum, counts, or a frequency map so you do not rescan the window.',
          'योग, गिनती या आवृत्ति मानचित्र रखें ताकि विंडो दोबारा न स्कैन करनी पड़े।',
          'Sum, counts ya frequency map rakho taaki window dobara scan na karni pade.',
        ),
      },
    ],
    algorithms: [
      {
        id: 'sw-max-sum',
        name: L('Max sum of k', 'k का अधिकतम योग', 'k ka max sum'),
        idea: L(
          'Sum the first k elements, then slide: add nums[i], subtract nums[i-k], track the best.',
          'पहले k का योग, फिर स्लाइड: nums[i] जोड़ें, nums[i-k] घटाएँ, सबसे अच्छा रखें।',
          'Pehle k ka sum, phir slide: nums[i] add, nums[i-k] subtract, best rakho.',
        ),
        time: 'O(n)',
        space: 'O(1)',
      },
      {
        id: 'sw-unique',
        name: L('Longest unique substring', 'सबसे लंबी अद्वितीय सबस्ट्रिंग', 'Longest unique substring'),
        idea: L(
          'Expand right. If a character repeats, move left until the window is unique again.',
          'दाएँ बढ़ाएँ। अक्षर दोहराए तो बाएँ तब तक हटाएँ जब विंडो अद्वितीय हो।',
          'Right expand karo. Character repeat ho to left hatao jab tak window unique ho.',
        ),
        time: 'O(n)',
        space: 'O(charset)',
      },
    ],
    questions: [
      {
        id: 'sw-q1',
        difficulty: 'easy',
        title: L('Average of each window', 'हर विंडो का औसत', 'Har window ka average'),
        prompt: L(
          'Given n and k, return the average of every contiguous block of length k.',
          'n और k दिए हैं। लंबाई k के हर सतत खंड का औसत लौटाएँ।',
          'n aur k diye hain. Length k ke har contiguous block ka average return karo.',
        ),
      },
      {
        id: 'sw-q2',
        difficulty: 'medium',
        title: L('Smallest subarray with sum ≥ S', 'योग ≥ S वाला सबसे छोटा उप-ऐरे', 'Sum >= S wala sabse chhota subarray'),
        prompt: L(
          'Expand until the sum is large enough, then shrink from the left to minimize length.',
          'योग काफी होने तक बढ़ाएँ, फिर बाएँ से सिकोड़कर लंबाई घटाएँ।',
          'Sum kaafi hone tak expand karo, phir left se shrink karke length kam karo.',
        ),
      },
      {
        id: 'sw-q3',
        difficulty: 'medium',
        title: L('At most k distinct', 'अधिकतम k अलग', 'At most k distinct'),
        prompt: L(
          'Longest substring with at most k different characters. What do you store in the window map?',
          'अधिकतम k अलग अक्षरों वाली सबसे लंबी सबस्ट्रिंग। विंडो मैप में क्या रखेंगे?',
          'At most k alag characters wali longest substring. Window map mein kya store karoge?',
        ),
      },
      {
        id: 'sw-q4',
        difficulty: 'hard',
        title: L('Minimum window covering a set', 'सेट ढकने वाली न्यूनतम विंडो', 'Set cover karne wali minimum window'),
        prompt: L(
          'Find the shortest substring of s that contains every required character from t, including duplicates.',
          's की सबसे छोटी सबस्ट्रिंग जिसमें t के सभी आवश्यक अक्षर हों, डुप्लिकेट सहित।',
          's ki sabse chhoti substring jisme t ke saare required characters hon, duplicates ke saath.',
        ),
      },
    ],
  },
  {
    id: 'prefix-sum',
    categoryId: 'arrays-strings',
    difficulty: 'intermediate',
    estimatedMinutes: 70,
    name: L('Prefix Sum', 'प्रीफ़िक्स योग', 'Prefix Sum'),
    description: L(
      'Precompute running totals so any subarray sum becomes two lookups. Also used with hash maps for target sums.',
      'चलते योग पहले से गिनें ताकि किसी भी उप-ऐरे का योग दो लुकअप में मिले। लक्ष्य योग के लिए हैश मैप के साथ भी।',
      'Running totals pehle se gino taaki kisi bhi subarray ka sum do lookups mein mil jaye. Target sums ke liye hashmap ke saath bhi.',
    ),
    prerequisites: ['arrays', 'basic-mathematics'],
    concepts: [
      {
        id: 'ps-range',
        title: L('Range sum identity', 'रेंज योग पहचान', 'Range sum identity'),
        summary: L(
          'sum(L..R) = prefix[R+1] - prefix[L]. Build prefix once in O(n).',
          'sum(L..R) = prefix[R+1] - prefix[L]। प्रीफ़िक्स एक बार O(n) में बनता है।',
          'sum(L..R) = prefix[R+1] - prefix[L]. Prefix ek baar O(n) mein banta hai.',
        ),
      },
      {
        id: 'ps-hash',
        title: L('Prefix + hashmap', 'प्रीफ़िक्स + हैशमैप', 'Prefix + hashmap'),
        summary: L(
          'If prefix[i] - prefix[j] = k then a subarray ending at i-1 sums to k.',
          'अगर prefix[i] - prefix[j] = k तो i-1 पर खत्म उप-ऐरे का योग k है।',
          'Agar prefix[i] - prefix[j] = k to i-1 par khatam subarray ka sum k hai.',
        ),
      },
      {
        id: 'ps-2d',
        title: L('2D prefix idea', '2D प्रीफ़िक्स विचार', '2D prefix idea'),
        summary: L(
          'Inclusion of rectangles: add top-left block, subtract overlapping strips, add the corner back.',
          'आयत योग: ऊपर-बाएँ जोड़ें, ओवरलैप घटाएँ, कोना वापस जोड़ें।',
          'Rectangle sum: top-left add karo, overlap subtract, corner wapas add.',
        ),
      },
    ],
    algorithms: [
      {
        id: 'ps-build',
        name: L('Build prefix array', 'प्रीफ़िक्स ऐरे बनाना', 'Prefix array banana'),
        idea: L(
          'prefix[0] = 0, prefix[i+1] = prefix[i] + nums[i]. Then answer range queries in O(1).',
          'prefix[0] = 0, prefix[i+1] = prefix[i] + nums[i]। फिर रेंज प्रश्न O(1) में।',
          'prefix[0] = 0, prefix[i+1] = prefix[i] + nums[i]. Phir range queries O(1) mein.',
        ),
        time: 'O(n) build, O(1) query',
        space: 'O(n)',
      },
      {
        id: 'ps-count-k',
        name: L('Count subarrays summing to k', 'योग k वाले उप-ऐरे गिनना', 'Sum k wale subarrays gina'),
        idea: L(
          'While scanning, look up how many earlier prefixes equal currentPrefix - k.',
          'स्कैन करते हुए देखें कितने पुराने प्रीफ़िक्स currentPrefix - k के बराबर हैं।',
          'Scan karte hue dekho kitne pehle prefixes currentPrefix - k ke barabar hain.',
        ),
        time: 'O(n)',
        space: 'O(n)',
      },
    ],
    questions: [
      {
        id: 'ps-q1',
        difficulty: 'easy',
        title: L('Range sum queries', 'रेंज योग प्रश्न', 'Range sum queries'),
        prompt: L(
          'Build a prefix array for [2, 3, 7, 1] and answer sum from index 1 to 3 (0-based).',
          '[2, 3, 7, 1] का प्रीफ़िक्स बनाएँ और इंडेक्स 1 से 3 का योग बताएँ।',
          '[2, 3, 7, 1] ka prefix banao aur index 1 se 3 ka sum batao.',
        ),
      },
      {
        id: 'ps-q2',
        difficulty: 'medium',
        title: L('Equilibrium index', 'संतुलन इंडेक्स', 'Equilibrium index'),
        prompt: L(
          'Find an index where left sum equals right sum. How does prefix help avoid extra passes?',
          'वह इंडेक्स जहाँ बायाँ योग दाएँ के बराबर हो। प्रीफ़िक्स अतिरिक्त पास कैसे बचाता है?',
          'Woh index jahan left sum right sum ke barabar ho. Prefix extra passes kaise bachata hai?',
        ),
      },
      {
        id: 'ps-q3',
        difficulty: 'medium',
        title: L('Subarray sum equals k', 'उप-ऐरे योग k', 'Subarray sum k'),
        prompt: L(
          'Count how many contiguous subarrays sum to k using prefix values and a map.',
          'प्रीफ़िक्स और मैप से गिनें कितने सतत उप-ऐरे का योग k है।',
          'Prefix aur map se gino kitne contiguous subarrays ka sum k hai.',
        ),
      },
      {
        id: 'ps-q4',
        difficulty: 'hard',
        title: L('Maximum sum of size k with prefix', 'आकार k का अधिकतम योग', 'Size k ka max sum with prefix'),
        prompt: L(
          'Using prefix sums, compute the maximum sum among all windows of length k. Compare with sliding window.',
          'प्रीफ़िक्स से लंबाई k की सभी विंडो में अधिकतम योग निकालें। स्लाइडिंग विंडो से तुलना करें।',
          'Prefix se length k ki saari windows mein max sum nikaalo. Sliding window se compare karo.',
        ),
      },
    ],
  },
  {
    id: 'hashing',
    categoryId: 'arrays-strings',
    difficulty: 'intermediate',
    estimatedMinutes: 80,
    name: L('Hashing', 'हैशिंग', 'Hashing'),
    description: L(
      'Turn a value into a bucket index so average lookup is O(1). Collisions still happen; you must know the tradeoff.',
      'मान को बकेट इंडेक्स में बदलें ताकि औसत लुकअप O(1) हो। टक्करें होती हैं; समझौता जानें।',
      'Value ko bucket index mein badlo taaki average lookup O(1) ho. Collisions hoti hain; tradeoff jaano.',
    ),
    prerequisites: ['arrays', 'basic-mathematics'],
    concepts: [
      {
        id: 'hash-fn',
        title: L('Hash function', 'हैश फ़ंक्शन', 'Hash function'),
        summary: L(
          'A good hash spreads keys. For integers, modulo a prime is a simple start.',
          'अच्छा हैश कुंजियाँ फैलाता है। पूर्णांकों के लिए अभाज्य से मॉड्यूलो सरल शुरुआत है।',
          'Accha hash keys failata hai. Integers ke liye prime se modulo simple start hai.',
        ),
      },
      {
        id: 'hash-col',
        title: L('Collisions', 'टक्करें', 'Collisions'),
        summary: L(
          'Chaining stores a list per bucket. Open addressing finds another empty slot.',
          'चेनिंग हर बकेट में सूची रखती है। ओपन एड्रेसिंग दूसरी खाली जगह खोजता है।',
          'Chaining har bucket mein list rakhti hai. Open addressing doosri empty slot dhundhta hai.',
        ),
      },
      {
        id: 'hash-use',
        title: L('When to hash', 'हैश कब करें', 'Hash kab karein'),
        summary: L(
          'Membership, frequency, grouping anagrams, and complement lookups (value that makes a pair).',
          'सदस्यता, आवृत्ति, एनाग्राम समूह, और जोड़ी पूरी करने वाले मान की खोज।',
          'Membership, frequency, anagram grouping, aur pair complete karne wali value ki lookup.',
        ),
      },
    ],
    algorithms: [
      {
        id: 'hash-two-sum',
        name: L('Complement map', 'पूरक मानचित्र', 'Complement map'),
        idea: L(
          'While scanning, ask if target - nums[i] was already seen. Store value → index.',
          'स्कैन करते हुए पूछें कि target - nums[i] पहले दिख चुका है या नहीं। मान → इंडेक्स रखें।',
          'Scan karte hue poocho ki target - nums[i] pehle dikh chuka hai ya nahi. Value → index store karo.',
        ),
        time: 'O(n) average',
        space: 'O(n)',
      },
      {
        id: 'hash-group',
        name: L('Group by key', 'कुंजी से समूह', 'Key se group'),
        idea: L(
          'Hash a canonical form (sorted letters) so anagrams land in the same bucket list.',
          'मानक रूप (सॉर्ट किए अक्षर) हैश करें ताकि एनाग्राम एक सूची में आएँ।',
          'Canonical form (sorted letters) hash karo taaki anagrams ek list mein aayein.',
        ),
        time: 'O(n * k log k)',
        space: 'O(n k)',
      },
    ],
    questions: [
      {
        id: 'hash-q1',
        difficulty: 'easy',
        title: L('Contains duplicate', 'डुप्लिकेट है?', 'Duplicate hai?'),
        prompt: L(
          'Return true if any value appears twice. What structure gives average O(n) time?',
          'अगर कोई मान दो बार आए तो true। औसत O(n) के लिए कौन सी संरचना?',
          'Agar koi value do baar aaye to true. Average O(n) ke liye kaun si structure?',
        ),
      },
      {
        id: 'hash-q2',
        difficulty: 'easy',
        title: L('Two sum with map', 'मैप से दो योग', 'Map se two sum'),
        prompt: L(
          'Find two indexes whose values add to target in one pass using a hashmap.',
          'हैशमैप से एक पास में दो इंडेक्स खोजें जिनका योग लक्ष्य हो।',
          'Hashmap se ek pass mein do indexes dhundo jinka sum target ho.',
        ),
      },
      {
        id: 'hash-q3',
        difficulty: 'medium',
        title: L('First repeating value', 'पहला दोहराया मान', 'Pehla repeating value'),
        prompt: L(
          'Return the first value whose second occurrence is earliest in left-to-right order.',
          'बाएँ-से-दाएँ क्रम में जिस मान की दूसरी उपस्थिति सबसे पहले आए, वह लौटाएँ।',
          'Left-to-right order mein jiski second occurrence sabse pehle aaye, woh value return karo.',
        ),
      },
      {
        id: 'hash-q4',
        difficulty: 'medium',
        title: L('Subarray with 0 sum', 'योग 0 वाला उप-ऐरे', 'Sum 0 wala subarray'),
        prompt: L(
          'Explain why seeing the same prefix sum twice means a zero-sum subarray exists between them.',
          'एक ही प्रीफ़िक्स योग दो बार दिखे तो उनके बीच शून्य-योग उप-ऐरे क्यों है?',
          'Agar same prefix sum do baar dikhe to unke beech zero-sum subarray kyun hota hai?',
        ),
      },
    ],
  },
]
