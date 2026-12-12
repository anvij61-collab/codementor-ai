import { L } from '../text'

export const foundationTopics = [
  {
    id: 'time-complexity',
    categoryId: 'foundation',
    difficulty: 'beginner',
    estimatedMinutes: 70,
    name: L('Time and Space Complexity', 'समय और स्थान जटिलता', 'Time aur Space Complexity'),
    description: L(
      'Measure how an algorithm grows as input size grows. Big-O helps you compare ideas before you write code.',
      'इनपुट बढ़ने पर एल्गोरिद्म कितना धीमा या भारी होता है, यह मापना सीखें। Big-O से कोड लिखने से पहले विचार तुलना कर सकते हैं।',
      'Input badhne par algorithm kitna slow ya heavy hota hai, yeh measure karna seekho. Big-O se code se pehle ideas compare kar sakte ho.',
    ),
    prerequisites: [],
    concepts: [
      {
        id: 'tc-big-o',
        title: L('Big-O notation', 'Big-O संकेतन', 'Big-O notation'),
        summary: L(
          'Describe the upper bound of growth. Ignore constants and smaller terms: O(2n + 10) becomes O(n).',
          'वृद्धि की ऊपरी सीमा बताएँ। अचर और छोटे पद छोड़ दें: O(2n + 10) को O(n) लिखते हैं।',
          'Growth ki upper bound batao. Constants aur chhote terms hatao: O(2n + 10) ko O(n) likhte hain.',
        ),
      },
      {
        id: 'tc-common',
        title: L('Common complexities', 'आम जटिलताएँ', 'Common complexities'),
        summary: L(
          'O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ). Nested loops often mean polynomial time.',
          'O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ)। नेस्टेड लूप अक्सर बहुपद समय देते हैं।',
          'O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ). Nested loops aksar polynomial time dete hain.',
        ),
      },
      {
        id: 'tc-space',
        title: L('Auxiliary space', 'अतिरिक्त स्थान', 'Extra space'),
        summary: L(
          'Count extra memory besides the input. Recursion uses call-stack space even if you declare few variables.',
          'इनपुट के अलावा अतिरिक्त मेमोरी गिनें। रिकर्शन कॉल स्टैक का स्थान लेती है।',
          'Input ke alawa extra memory gino. Recursion call stack ka space leti hai.',
        ),
      },
    ],
    algorithms: [
      {
        id: 'tc-count-loops',
        name: L('Loop counting', 'लूप गिनना', 'Loop counting'),
        idea: L(
          'Add the work of each loop. A loop over n with O(1) body is O(n). Two nested n-loops are O(n²).',
          'हर लूप का काम जोड़ें। n पर O(1) शरीर वाला लूप O(n) है। दो नेस्टेड n-लूप O(n²) हैं।',
          'Har loop ka kaam jodo. n par O(1) body wala loop O(n) hai. Do nested n-loops O(n²) hain.',
        ),
        time: 'O(n) to O(n²)',
        space: 'O(1)',
      },
      {
        id: 'tc-halving',
        name: L('Halving argument', 'आधा करते जाना', 'Halving argument'),
        idea: L(
          'If each step cuts the remaining input in half, you get logarithmic time, like binary search.',
          'अगर हर कदम शेष इनपुट आधा करे, तो समय लघुगणकीय होता है, जैसे बाइनरी सर्च।',
          'Agar har step remaining input aadha kare, to time logarithmic hota hai, jaise binary search.',
        ),
        time: 'O(log n)',
        space: 'O(1)',
      },
    ],
    questions: [
      {
        id: 'tc-q1',
        difficulty: 'easy',
        title: L('Name the nested-loop cost', 'नेस्टेड लूप की लागत', 'Nested loop ki cost'),
        prompt: L(
          'Two loops: outer runs n times, inner runs n times, body is O(1). What is the time complexity?',
          'दो लूप: बाहरी n बार, भीतरी n बार, शरीर O(1)। समय जटिलता क्या है?',
          'Do loops: outer n baar, inner n baar, body O(1). Time complexity kya hai?',
        ),
      },
      {
        id: 'tc-q2',
        difficulty: 'easy',
        title: L('Drop the constants', 'अचर हटाएँ', 'Constants hatao'),
        prompt: L(
          'An algorithm does 5n + 40 operations. Write the Big-O time.',
          'एक एल्गोरिद्म 5n + 40 ऑपरेशन करता है। Big-O समय लिखें।',
          'Ek algorithm 5n + 40 operations karta hai. Big-O time likho.',
        ),
      },
      {
        id: 'tc-q3',
        difficulty: 'medium',
        title: L('Recursion stack space', 'रिकर्शन स्टैक स्थान', 'Recursion stack space'),
        prompt: L(
          'A function calls itself with n-1 until n is 0 and does O(1) work per call. Time and extra space?',
          'फ़ंक्शन खुद को n-1 के साथ तब तक कॉल करता है जब तक n 0 न हो, हर कॉल O(1)। समय और अतिरिक्त स्थान?',
          'Function khud ko n-1 ke saath tab tak call karta hai jab tak n 0 na ho, har call O(1). Time aur extra space?',
        ),
      },
      {
        id: 'tc-q4',
        difficulty: 'medium',
        title: L('Compare two ideas', 'दो विचारों की तुलना', 'Do ideas compare karo'),
        prompt: L(
          'Idea A is O(n log n). Idea B is O(n²). For n = 10,000, which is usually faster and why?',
          'विचार A O(n log n) है, B O(n²) है। n = 10,000 पर आमतौर पर कौन तेज़ है और क्यों?',
          'Idea A O(n log n) hai, B O(n²) hai. n = 10,000 par usually kaun tez hai aur kyun?',
        ),
      },
    ],
  },
  {
    id: 'basic-mathematics',
    categoryId: 'foundation',
    difficulty: 'beginner',
    estimatedMinutes: 65,
    name: L('Basic Mathematics', 'मूल गणित', 'Basic Mathematics'),
    description: L(
      'Integers, remainders, primes, GCD, and modular thinking appear in hashing, number theory, and contest problems.',
      'पूर्णांक, शेषफल, अभाज्य, GCD और मॉड्यूलर सोच हैशिंग व संख्या सिद्धांत में आती है।',
      'Integers, remainders, primes, GCD aur modular thinking hashing aur number problems mein aate hain.',
    ),
    prerequisites: ['time-complexity'],
    concepts: [
      {
        id: 'math-mod',
        title: L('Modulo arithmetic', 'मॉड्यूलो अंकगणित', 'Modulo arithmetic'),
        summary: L(
          'a % m is the remainder. Useful for wrap-around indexes, even/odd checks, and large-number hashes.',
          'a % m शेषफल है। घूमते इंडेक्स, सम/विषम जाँच और हैश के लिए उपयोगी।',
          'a % m remainder hai. Wrap-around indexes, even/odd checks aur hashes ke liye useful.',
        ),
      },
      {
        id: 'math-gcd',
        title: L('GCD and LCM', 'GCD और LCM', 'GCD aur LCM'),
        summary: L(
          'Euclid: gcd(a, b) = gcd(b, a % b). Then lcm(a, b) = a / gcd(a, b) * b to avoid overflow.',
          'यूक्लिड: gcd(a, b) = gcd(b, a % b)। lcm(a, b) = a / gcd * b।',
          'Euclid: gcd(a, b) = gcd(b, a % b). Phir lcm(a, b) = a / gcd * b.',
        ),
      },
      {
        id: 'math-primes',
        title: L('Primality basics', 'अभाज्य जाँच', 'Prime check basics'),
        summary: L(
          'Trial division up to sqrt(n) tests a single number. A sieve finds many primes up to n.',
          'sqrt(n) तक भाग देकर एक संख्या जाँचें। छलनी से n तक कई अभाज्य मिलते हैं।',
          'sqrt(n) tak divide karke ek number check karo. Sieve se n tak kai primes milte hain.',
        ),
      },
    ],
    algorithms: [
      {
        id: 'math-euclid',
        name: L('Euclidean GCD', 'यूक्लिडियन GCD', 'Euclidean GCD'),
        idea: L(
          'Replace the larger number with the remainder until the remainder is 0. The other number is the GCD.',
          'बड़ी संख्या को शेषफल से बदलते जाएँ जब तक शेष 0 न हो। दूसरी संख्या GCD है।',
          'Badi number ko remainder se replace karte raho jab tak remainder 0 na ho. Doosri number GCD hai.',
        ),
        time: 'O(log min(a, b))',
        space: 'O(1)',
      },
      {
        id: 'math-sieve',
        name: L('Sieve of Eratosthenes', 'इराटोस्थनीज की छलनी', 'Sieve of Eratosthenes'),
        idea: L(
          'Mark multiples of each prime starting at p². Remaining unmarked numbers are prime.',
          'हर अभाज्य p के गुणज p² से चिह्नित करें। बचे बिना निशान वाले अभाज्य हैं।',
          'Har prime p ke multiples p² se mark karo. Bache unmarked numbers prime hain.',
        ),
        time: 'O(n log log n)',
        space: 'O(n)',
      },
    ],
    questions: [
      {
        id: 'math-q1',
        difficulty: 'easy',
        title: L('Even or odd without text', 'बिना शब्द के सम/विषम', 'Even ya odd without text'),
        prompt: L(
          'How do you check if n is even using modulo? What about using bitwise AND?',
          'मॉड्यूलो से n सम है या नहीं कैसे देखें? बिटवाइज़ AND से कैसे?',
          'Modulo se n even hai ya nahi kaise check karoge? Bitwise AND se kaise?',
        ),
      },
      {
        id: 'math-q2',
        difficulty: 'easy',
        title: L('GCD of 48 and 18', '48 और 18 का GCD', '48 aur 18 ka GCD'),
        prompt: L(
          'Run Euclid by hand on 48 and 18. List the remainders and the final GCD.',
          '48 और 18 पर यूक्लिड हाथ से चलाएँ। शेषफल और अंतिम GCD लिखें।',
          '48 aur 18 par Euclid haath se chalao. Remainders aur final GCD likho.',
        ),
      },
      {
        id: 'math-q3',
        difficulty: 'medium',
        title: L('Count primes up to 30', '30 तक अभाज्य गिनें', '30 tak primes gino'),
        prompt: L(
          'Using a sieve mindset, list primes ≤ 30. Which first multiple of 5 do you start marking?',
          'छलनी की सोच से 30 तक अभाज्य लिखें। 5 का पहला गुणज किससे चिह्नित करेंगे?',
          'Sieve soch se 30 tak primes likho. 5 ka pehla multiple kahan se mark karoge?',
        ),
      },
      {
        id: 'math-q4',
        difficulty: 'medium',
        title: L('Wrap an index', 'इंडेक्स घुमाना', 'Index wrap karo'),
        prompt: L(
          'You stand at index i in an array of length n and take k steps forward with wrap-around. Formula?',
          'लंबाई n की ऐरे में इंडेक्स i पर हैं और k कदम आगे घूमकर जाते हैं। सूत्र क्या है?',
          'Length n ki array mein index i par ho aur k steps aage wrap karke jaate ho. Formula kya hai?',
        ),
      },
    ],
  },
  {
    id: 'basic-recursion',
    categoryId: 'foundation',
    difficulty: 'beginner',
    estimatedMinutes: 80,
    name: L('Basic Recursion', 'मूल रिकर्शन', 'Basic Recursion'),
    description: L(
      'A function solves a smaller copy of the same problem. You need a base case, a shrinking argument, and a combination step.',
      'फ़ंक्शन उसी समस्या की छोटी प्रति सुलझाता है। आधार मामला, सिकुड़ता तर्क और जोड़ने का कदम चाहिए।',
      'Function usi problem ki chhoti copy solve karta hai. Base case, shrinking argument aur combine step chahiye.',
    ),
    prerequisites: ['time-complexity'],
    concepts: [
      {
        id: 'rec-base',
        title: L('Base case', 'आधार मामला', 'Base case'),
        summary: L(
          'Stop when the input is small enough to answer directly. Missing this causes infinite recursion.',
          'जब इनपुट इतना छोटा हो कि सीधे उत्तर मिले, रुक जाएँ। बिना इसके रिकर्शन अनंत हो जाती है।',
          'Jab input itna chhota ho ki seedha answer mil jaye, ruk jao. Iske bina recursion infinite ho jati hai.',
        ),
      },
      {
        id: 'rec-stack',
        title: L('Call stack', 'कॉल स्टैक', 'Call stack'),
        summary: L(
          'Each call waits for the smaller call. Depth often equals extra space. Too deep can overflow.',
          'हर कॉल छोटी कॉल का इंतज़ार करती है। गहराई अक्सर अतिरिक्त स्थान है। बहुत गहराई ओवरफ़्लो कर सकती है।',
          'Har call chhoti call ka wait karti hai. Depth aksar extra space hoti hai. Zyada deep overflow kar sakti hai.',
        ),
      },
      {
        id: 'rec-vs-iter',
        title: L('Recursion vs loops', 'रिकर्शन बनाम लूप', 'Recursion vs loops'),
        summary: L(
          'Loops are often cheaper in space. Recursion is clearer for trees, divide-and-conquer, and backtracking.',
          'लूप अक्सर स्थान में सस्ते हैं। पेड़, डिवाइड-एंड-कॉनकर और बैकट्रैकिंग में रिकर्शन साफ़ होती है।',
          'Loops aksar space mein saste hote hain. Trees, divide-and-conquer aur backtracking mein recursion saaf hoti hai.',
        ),
      },
    ],
    algorithms: [
      {
        id: 'rec-factorial',
        name: L('Factorial', 'फैक्टोरियल', 'Factorial'),
        idea: L(
          'n! = n * (n-1)!. Base case 0! = 1. This is linear time and linear stack space.',
          'n! = n * (n-1)!। आधार 0! = 1। समय रैखिक, स्टैक स्थान भी रैखिक।',
          'n! = n * (n-1)!. Base 0! = 1. Time linear, stack space bhi linear.',
        ),
        time: 'O(n)',
        space: 'O(n)',
      },
      {
        id: 'rec-binary',
        name: L('Recursive binary search', 'रिकर्सिव बाइनरी सर्च', 'Recursive binary search'),
        idea: L(
          'Compare the middle element, then recurse on one half. Depth is logarithmic.',
          'मध्य तत्व से तुलना करें, फिर आधे पर रिकर्स करें। गहराई लघुगणकीय है।',
          'Middle element se compare karo, phir ek half par recurse karo. Depth logarithmic hai.',
        ),
        time: 'O(log n)',
        space: 'O(log n)',
      },
    ],
    questions: [
      {
        id: 'rec-q1',
        difficulty: 'easy',
        title: L('Sum 1 to n', '1 से n तक योग', '1 se n tak sum'),
        prompt: L(
          'Write the recurrence for sum(n) and its base case. Do not write a loop.',
          'sum(n) का पुनरावृत्ति संबंध और आधार मामला लिखें। लूप न लिखें।',
          'sum(n) ka recurrence aur base case likho. Loop mat likho.',
        ),
      },
      {
        id: 'rec-q2',
        difficulty: 'easy',
        title: L('Spot the missing base', 'गायब आधार खोजें', 'Missing base dhundo'),
        prompt: L(
          'A function returns f(n-1) + f(n-2) with no other return. What goes wrong, and what bases fix it?',
          'फ़ंक्शन केवल f(n-1)+f(n-2) लौटाता है। क्या गड़बड़ है और कौन से आधार ठीक करते हैं?',
          'Function sirf f(n-1)+f(n-2) return karta hai. Kya galat hai aur kaun se bases theek karte hain?',
        ),
      },
      {
        id: 'rec-q3',
        difficulty: 'medium',
        title: L('Reverse a string', 'स्ट्रिंग उलटी करें', 'String reverse karo'),
        prompt: L(
          'Describe a recursive way to reverse a string by shrinking it from both ends or from the front.',
          'स्ट्रिंग को दोनों सिरों या आगे से सिकोड़कर रिकर्सिव उलटा करने का तरीका बताएँ।',
          'String ko dono ends ya front se shrink karke recursive reverse ka tarika batao.',
        ),
      },
      {
        id: 'rec-q4',
        difficulty: 'medium',
        title: L('Count stack frames', 'स्टैक फ़्रेम गिनें', 'Stack frames gino'),
        prompt: L(
          'f(n) calls f(n-1) once until n = 0. How many frames are on the stack at the deepest point?',
          'f(n) एक बार f(n-1) कॉल करता है जब तक n = 0। सबसे गहरे बिंदु पर कितने फ़्रेम हैं?',
          'f(n) ek baar f(n-1) call karta hai jab tak n = 0. Sabse deep point par kitne frames hain?',
        ),
      },
    ],
  },
]
