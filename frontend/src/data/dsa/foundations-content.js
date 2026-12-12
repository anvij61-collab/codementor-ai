import { L } from './text'

export const FOUNDATION_LESSONS = {
  'time-complexity': {
    introduction: {
      definition: L(
        'Time complexity describes how the number of operations grows as an input size grows; space complexity describes the memory needed beyond the input.',
        'समय जटिलता बताती है कि इनपुट का आकार बढ़ने पर ऑपरेशनों की संख्या कैसे बढ़ती है; स्थान जटिलता इनपुट के अलावा आवश्यक स्मृति बताती है।',
        'Time complexity batati hai ki input size badhne par operations ka count kaise grow karta hai; space complexity batati hai ki input ke alawa kitni memory chahiye.',
      ),
      whyUse: L(
        'Complexity gives a hardware-independent way to compare approaches and to predict whether a solution will slow down sharply on larger tests.',
        'जटिलता हार्डवेयर से स्वतंत्र तरीके से तरीकों की तुलना करने और बड़े परीक्षणों में समाधान धीमा होने का अनुमान लगाने में मदद करती है।',
        'Complexity hardware-independent comparison aur bade tests par solution slow ho sakta hai ya nahi, iska estimate deti hai.',
      ),
      applications: [
        L('Choosing between a full scan and a faster search.', 'पूर्ण स्कैन और तेज़ खोज में से चुनना।', 'Full scan aur faster search mein se choose karna.'),
        L('Estimating limits before implementation.', 'कार्यान्वयन से पहले सीमा का अनुमान लगाना।', 'Implementation se pehle limits ka estimate lagaana.'),
        L('Balancing speed, memory, and code simplicity.', 'गति, स्मृति और कोड की सरलता में संतुलन रखना।', 'Speed, memory aur code simplicity ke beech balance rakhna.'),
      ],
    },
    concepts: [
      {
        id: 'tc-asymptotic-growth',
        title: L('Asymptotic growth', 'अनुपाती वृद्धि', 'Asymptotic growth'),
        explanation: L(
          'Big-O emphasizes the fastest-growing term and ignores fixed costs. For n elements, 3n + 100 is O(n), while n² + 20n is O(n²). It is usually a worst-case or upper-bound style description.',
          'Big-O सबसे तेज़ बढ़ने वाले पद पर ध्यान देता है और स्थिर लागत छोड़ देता है। n तत्वों के लिए 3n + 100, O(n) है और n² + 20n, O(n²) है। यह सामान्यतः सबसे खराब स्थिति या ऊपरी सीमा बताता है।',
          'Big-O sabse fast growing term par dhyaan deta hai aur fixed costs ignore karta hai. n elements ke liye 3n + 100, O(n) hai aur n² + 20n, O(n²) hai. Usually yeh worst-case ya upper-bound describe karta hai.',
        ),
        example: L(
          'One 100-item pass has O(100) work mathematically, but conventionally O(n) for arbitrary input size.',
          '100 तत्वों का एक पास गणितीय रूप से O(100) काम है, लेकिन मनमाने इनपुट आकार के लिए उसे सामान्यतः O(n) कहते हैं।',
          '100 elements ka ek pass mathematically O(100) work hai, but arbitrary input size ke liye conventionally O(n) bola jaata hai.',
        ),
        visual: L(
          'n = 10:  n -> 10, n² -> 100, 2ⁿ -> 1024\nn = 100: n -> 100, n² -> 10000, 2ⁿ -> an enormous number',
          'n = 10: n -> 10, n² -> 100, 2ⁿ -> 1024\nn = 100: n -> 100, n² -> 10000, 2ⁿ -> बहुत बड़ी संख्या',
          'n = 10: n -> 10, n² -> 100, 2ⁿ -> 1024\nn = 100: n -> 100, n² -> 10000, 2ⁿ -> bahut badi number',
        ),
        commonMistakes: [
          L('Calling O(2n) a different complexity from O(n).', 'O(2n) को O(n) से अलग जटिलता कहना।', 'O(2n) ko O(n) se different complexity kehna.'),
          L('Ignoring logarithms in repeatedly halved ranges.', 'बार-बार आधे होते भाग में लॉगरिद्म को न गिनना।', 'Repeatedly halved range mein log ko ignore karna.'),
        ],
      },
      {
        id: 'tc-loops-and-space',
        title: L('Loops, nesting, and extra space', 'लूप, नेस्टिंग और अतिरिक्त स्थान', 'Loops, nesting aur extra space'),
        explanation: L(
          'A loop that performs constant work once per element adds O(n). One loop inside another, both over n, is O(n²). Copying an array for an answer or creating n recursive stack frames adds to auxiliary space.',
          'एक लूप जो हर तत्व पर स्थिर काम करता है, O(n) जोड़ता है। n पर चलने वाले दो नेस्टेड लूप O(n²) देते हैं। उत्तर के लिए ऐरे की नकल करना या n रिकर्शन स्टैक फ्रेम बनाना अतिरिक्त स्थान बढ़ाता है।',
          'Ek loop jo har element par constant work karta hai, O(n) add karta hai. n par chalne wale do nested loops O(n²) dete hain. Answer ke liye array copy karna ya n recursive stack frames banana extra space badhaata hai.',
        ),
        example: L(
          'Read all n values once: O(n) time and O(1) auxiliary space. Store a copy of all n values: O(n) auxiliary space.',
          'n मानों को एक बार पढ़ना: O(n) समय और O(1) अतिरिक्त स्थान। n मानों की नकल रखना: O(n) अतिरिक्त स्थान।',
          'n values ko ek baar read karna: O(n) time aur O(1) extra space. n values ki copy rakhna: O(n) extra space.',
        ),
        visual: L(
          'Outer loop i = 0..n-1\n  Inner loop j = 0..n-1\n    do constant work\n=> n × n cells',
          'बाहरी लूप i = 0..n-1\n  भीतरी लूप j = 0..n-1\n    स्थिर काम करें\n=> n × n जगह',
          'Outer loop i = 0..n-1\n  Inner loop j = 0..n-1\n    constant work\n=> n × n cells',
        ),
        commonMistakes: [
          L('Forgetting that a nested loop may finish early or run only once for a given input.', 'यह भूलना कि नेस्टेड लूप किसी इनपुट में जल्दी समाप्त हो सकता है या सिर्फ़ एक बार चल सकता है।', 'Yeh bhoolna ki nested loop kisi input ke liye early finish ya sirf ek baar chal sakta hai.'),
          L('Counting the input array itself as auxiliary space.', 'इनपुट ऐरे को ही अतिरिक्त स्थान मान लेना।', 'Input array ko hi extra space maan lena.'),
        ],
      },
    ],
    algorithms: [
      {
        id: 'tc-linear-max-scan',
        name: L('Linear maximum scan', 'रैखिक अधिकतम स्कैन', 'Linear maximum scan'),
        intuition: L(
          'Visit each element once while retaining only the largest value seen so far. No full array copy or second pass is needed.',
          'हर तत्व को एक बार देखें और अब तक का केवल सबसे बड़ा मान रखें। ऐरे की नकल या दूसरा पास आवश्यक नहीं है।',
          'Har element ko ek baar visit karo aur ab tak ka sirf largest value rakho. Full array copy ya second pass required nahi hai.',
        ),
        steps: [
          L('If the array is empty, return 0 for this problem convention.', 'यदि ऐरे खाली है, तो इस समस्या के नियम के अनुसार 0 लौटाएँ।', 'Array empty ho to is problem convention ke according 0 return karo.'),
          L('Set the answer to the first element.', 'उत्तर को पहले तत्व पर सेट करें।', 'Answer ko first element par set karo.'),
          L('For each remaining element, replace the answer if the element is larger.', 'बाकी हर तत्व के लिए, तत्व बड़ा हो तो उत्तर बदलें।', 'Baaki har element ke liye, element bada ho to answer replace karo.'),
          L('Return the stored maximum after the final element.', 'अंतिम तत्व के बाद रखा गया अधिकतम मान लौटाएँ।', 'Final element ke baad stored maximum return karo.'),
        ],
        pseudocode:
          'if array is empty:\n    return 0\nmaximum = array[0]\nfor i from 1 to length(array) - 1:\n    if array[i] > maximum:\n        maximum = array[i]\nreturn maximum',
        javaImplementation:
          'public static int findMaximum(int[] nums) {\n    if (nums.length == 0) return 0;\n    int maximum = nums[0];\n    for (int i = 1; i < nums.length; i++) {\n        if (nums[i] > maximum) maximum = nums[i];\n    }\n    return maximum;\n}',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        walkthrough: L(
          'For [3, 7, 2, 9, 4], the stored maximum changes from 3 to 7 and then to 9; the remaining 4 does not replace it.',
          '[3, 7, 2, 9, 4] में रखा गया अधिकतम 3 से 7 और फिर 9 हो जाता है; अंतिम 4 उसे बदलता नहीं है।',
          '[3, 7, 2, 9, 4] mein stored maximum 3 se 7 aur phir 9 hota hai; baaki 4 replace nahi karta.',
        ),
      },
      {
        id: 'tc-nested-loop-operation-count',
        name: L('Nested-loop operation count', 'नेस्टेड लूप ऑपरेशन गिनती', 'Nested-loop operation count'),
        intuition: L(
          'Count one unit for every execution of the innermost body. Nested dependent loops can form a triangular total even though there is only one loop pair.',
          'भीतरी लूप के हर निष्पादन को एक इकाई गिनें। नेस्टेड आश्रित लूपों में केवल एक लूप जोड़ी के बावजूद त्रिकोणीय कुल बन सकता है।',
          'Innermost loop ke har execution ko ek unit count karo. Nested dependent loops mein sirf ek loop pair hone ke bawajood triangular total ban sakta hai.',
        ),
        steps: [
          L('Set an operation counter to 0.', 'ऑपरेशन काउंटर को 0 पर सेट करें।', 'Operation counter ko 0 par set karo.'),
          L('For i from 0 to n - 1, run j from i to n - 1.', 'i को 0 से n - 1 तक चलाएँ और j को i से n - 1 तक चलाएँ।', 'i ko 0 se n - 1 tak chalao aur j ko i se n - 1 tak chalao.'),
          L('Increment the counter once in the inner body.', 'भीतरी शरीर में काउंटर एक बार बढ़ाएँ।', 'Inner body mein counter ek baar increase karo.'),
          L('Return the counter: n(n + 1)/2.', 'काउंटर लौटाएँ: n(n + 1)/2।', 'Counter return karo: n(n + 1)/2.'),
        ],
        pseudocode:
          'operations = 0\nfor i from 0 to n - 1:\n    for j from i to n - 1:\n        operations = operations + 1\nreturn operations',
        javaImplementation:
          'public static long countTriangularOperations(int n) {\n    if (n < 0) throw new IllegalArgumentException("n must be non-negative");\n    long operations = 0L;\n    for (int i = 0; i < n; i++) {\n        for (int j = i; j < n; j++) operations++;\n    }\n    return operations;\n}',
        timeComplexity: 'O(n²)',
        spaceComplexity: 'O(1)',
        walkthrough: L(
          'For n = 4, the inner body runs 4 + 3 + 2 + 1 = 10 times. The exact count is 10, and the growth class remains O(n²).',
          'n = 4 के लिए भीतरी शरीर 4 + 3 + 2 + 1 = 10 बार चलता है। सटीक गिनती 10 है और वृद्धि वर्ग O(n²) रहता है।',
          'n = 4 ke liye inner body 4 + 3 + 2 + 1 = 10 baar chalta hai. Exact count 10 hai aur growth class O(n²) rehta hai.',
        ),
      },
      {
        id: 'tc-kadane-max-subarray',
        name: L('Maximum subarray sum', 'अधिकतम उपऐरे योग', 'Maximum subarray sum'),
        intuition: L(
          'Keep the best sum ending at the current index. If the previous running sum is negative, it cannot improve the next subarray, so restart from the current value.',
          'वर्तमान अनुक्रमणिका पर समाप्त होने वाला सबसे अच्छा योग रखें। पिछला चलित योग ऋणात्मक हो तो वह अगले उपऐरे को बेहतर नहीं करेगा, इसलिए वर्तमान मान से फिर शुरू करें।',
          'Current index par ending best sum rakho. Previous running sum negative ho to woh next subarray ko improve nahi karega, isliye current value se restart karo.',
        ),
        steps: [
          L('If the array is empty, return 0 for this specified convention.', 'यदि ऐरे खाली है, तो इस परिभाषा के अनुसार 0 लौटाएँ।', 'Array empty ho to is convention ke according 0 return karo.'),
          L('Set the running sum and answer to the first element.', 'चलित योग और उत्तर को पहले तत्व पर सेट करें।', 'Running sum aur answer ko first element par set karo.'),
          L('For every remaining element, take max(value, runningSum + value).', 'बाकी हर तत्व के लिए max(value, runningSum + value) लें।', 'Baaki har element ke liye max(value, runningSum + value) lo.'),
          L('Update the answer if the new running sum is larger.', 'यदि नया चलित योग बड़ा हो तो उत्तर अपडेट करें।', 'New running sum bada ho to answer update karo.'),
        ],
        pseudocode:
          'if array is empty:\n    return 0\nrunning = array[0]\nbest = array[0]\nfor i from 1 to length(array) - 1:\n    running = max(array[i], running + array[i])\n    best = max(best, running)\nreturn best',
        javaImplementation:
          'public static int maxSubarraySum(int[] nums) {\n    if (nums.length == 0) return 0;\n    int running = nums[0];\n    int best = nums[0];\n    for (int i = 1; i < nums.length; i++) {\n        running = Math.max(nums[i], running + nums[i]);\n        best = Math.max(best, running);\n    }\n    return best;\n}',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        walkthrough: L(
          'For [-2, 1, -3, 4, -1], start with -2, then restart at 1, reject -3 by keeping 1, obtain 5 at 4, and keep 4 after -1. The best sum is 5.',
          '[-2, 1, -3, 4, -1] में -2 से शुरू करें, फिर 1 से पुनः शुरू करें, -3 को छोड़कर 1 रखें, 4 पर 5 पाएँ और -1 के बाद 4 रखें। अधिकतम योग 5 है।',
          '[-2, 1, -3, 4, -1] mein -2 se start karo, phir 1 se restart, -3 ko reject karke 1 rakho, 4 par 5 pao, aur -1 ke baad 4 rakhna. Best sum 5 hai.',
        ),
      },
    ],
    questions: [
      {
        id: 'tc-q-positive-scan',
        difficulty: 'easy',
        title: L('Find the largest element', 'सबसे बड़ा तत्व खोजें', 'Largest element dhundo'),
        statement: L(
          'Given an integer array of length n, return the maximum value. If n is 0, return 0.',
          'n लंबाई का पूर्णांक ऐरे दिया है। अधिकतम मान लौटाएँ। n 0 हो तो 0 लौटाएँ।',
          'n length ka integer array diya hai. Maximum value return karo. n 0 ho to 0 return karo.',
        ),
        examples: [
          { input: 'nums = [3, 7, 2, 9, 4]', output: '9', explanation: L('9 is the largest value in the array.', 'ऐरे में 9 सबसे बड़ा मान है।', 'Array mein 9 sabse bada value hai.') },
          { input: 'nums = [-8, -2, -5]', output: '-2', explanation: L('The maximum of negative values is -2, not 0.', 'ऋणात्मक मानों में अधिकतम -2 है, 0 नहीं।', 'Negative values mein maximum -2 hai, 0 nahi.') },
        ],
        constraints: [
          L('The length n satisfies 0 <= n <= 10^5.', 'लंबाई n इस प्रकार है: 0 <= n <= 10^5.', 'Length n satisfy karta hai: 0 <= n <= 10^5.'),
          L('Each value fits in a 32-bit signed integer.', 'हर मान 32-बिट साइनित पूर्णांक में आता है।', 'Har value 32-bit signed integer mein fit hota hai.'),
        ],
        relatedAlgorithmId: 'tc-linear-max-scan',
      },
      {
        id: 'tc-q-max-subarray-sum',
        difficulty: 'medium',
        title: L('Maximum contiguous subarray', 'अधिकतम लगातार उपऐरे', 'Maximum contiguous subarray'),
        statement: L(
          'Return the maximum sum of a non-empty contiguous subarray. The array may contain negative values.',
          'नॉन-एम्प्टी लगातार उपऐरे का अधिकतम योग लौटाएँ। ऐरे में ऋणात्मक मान हो सकते हैं।',
          'Non-empty contiguous subarray ka maximum sum return karo. Array mein negative values ho sakti hain.',
        ),
        examples: [
          { input: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]', output: '6', explanation: L('[4, -1, 2, 1] has sum 6.', '[4, -1, 2, 1] का योग 6 है।', '[4, -1, 2, 1] ka sum 6 hai.') },
          { input: 'nums = [-1, -2, -3]', output: '-1', explanation: L('The least negative value gives the maximum subarray sum.', 'सबसे कम ऋणात्मक मान अधिकतम उपऐरे योग देता है।', 'Least negative value maximum subarray sum deta hai.') },
        ],
        constraints: [
          L('The length n satisfies 1 <= n <= 10^5.', 'लंबाई n इस प्रकार है: 1 <= n <= 10^5.', 'Length n satisfy karta hai: 1 <= n <= 10^5.'),
          L('The sum is guaranteed to fit in a 32-bit signed integer.', 'योग 32-बिट साइनित पूर्णांक में आता है।', 'Sum 32-bit signed integer mein fit hota hai.'),
        ],
        relatedAlgorithmId: 'tc-kadane-max-subarray',
      },
    ],
  },

  'basic-recursion': {
    introduction: {
      definition: L(
        'Recursion is a technique in which a function solves a problem by calling itself with a smaller input and stops through a base case.',
        'रिकर्शन एक तकनीक है जिसमें फ़ंक्शन छोटे इनपुट के साथ खुद को कॉल करके समस्या हल करता है और आधार मामले पर रुकता है।',
        'Recursion ek technique hai jismein function smaller input ke saath khud ko call karke problem solve karta hai aur base case par rukta hai.',
      ),
      whyUse: L(
        'Recursive definitions match naturally recursive structures and make divide-and-conquer or backtracking steps easier to express.',
        'रिकर्सिव परिभाषाएँ प्राकृतिक रूप से रिकर्सिव संरचनाओं से मेल खाती हैं और डिवाइड-एंड-कॉनकर या बैकट्रैकिंग लिखना आसान बनाती हैं।',
        'Recursive definitions naturally recursive structures se match hoti hain aur divide-and-conquer ya backtracking steps easy se express hoti hain.',
      ),
      applications: [
        L('Traversing trees and nested structures.', 'पेड़ और नेस्टेड संरचनाएँ पार करना।', 'Trees aur nested structures traverse karna.'),
        L('Defining factorial, Fibonacci, and divide-and-conquer algorithms.', 'फैक्टोरियल, फिबोनाची और डिवाइड-एंड-कॉनकर एल्गोरिद्म की परिभाषा देना।', 'Factorial, Fibonacci aur divide-and-conquer algorithms define karna.'),
        L('Exploring choices with backtracking.', 'बैकट्रैकिंग से विकल्पों की खोज करना।', 'Backtracking se choices explore karna.'),
      ],
    },
    concepts: [
      {
        id: 'rec-base-and-progress',
        title: L('Base case and progress', 'आधार मामला और प्रगति', 'Base case aur progress'),
        explanation: L(
          'Every recursive function needs a direct answer for at least one smallest input. Each call must move toward that input; otherwise recursion repeats forever.',
          'हर रिकर्सिव फ़ंक्शन को कम से कम एक सबसे छोटे इनपुट का सीधा उत्तर चाहिए। हर कॉल उस इनपुट की ओर बढ़नी चाहिए; अन्यथा रिकर्शन हमेशा दोहराती है।',
          'Har recursive function ko kam se kam ek smallest input ka direct answer chahiye. Har call us input ki taraf badhani chahiye; warna recursion repeat hoti rahegi.',
        ),
        example: L(
          'For sum(n), sum(0) = 0 is the base case and sum(n) = n + sum(n - 1) makes progress toward 0.',
          'sum(n) में sum(0) = 0 आधार मामला है और sum(n) = n + sum(n - 1), 0 की ओर बढ़ाता है।',
          'sum(n) mein sum(0) = 0 base case hai aur sum(n) = n + sum(n - 1), 0 ki taraf progress karta hai.',
        ),
        visual: L(
          'sum(4) -> 4 + sum(3)\nsum(3) -> 3 + sum(2)\nsum(2) -> 2 + sum(1)\nsum(1) -> 1 + sum(0)\nsum(0) -> 0',
          'sum(4) -> 4 + sum(3)\nsum(3) -> 3 + sum(2)\nsum(2) -> 2 + sum(1)\nsum(1) -> 1 + sum(0)\nsum(0) -> 0',
          'sum(4) -> 4 + sum(3)\nsum(3) -> 3 + sum(2)\nsum(2) -> 2 + sum(1)\nsum(1) -> 1 + sum(0)\nsum(0) -> 0',
        ),
        commonMistakes: [
          L('Missing a base case or having a base case unreachable by the recursive calls.', 'आधार मामला न होना या रिकर्सिव कॉलों से उसका न पहुँच पाना।', 'Base case missing hona ya recursive calls se unreachable base case hona.'),
          L('Making the recursive argument larger or unchanged.', 'रिकर्सिव तर्क को बड़ा करना या न बदलना।', 'Recursive argument ko bada ya unchanged rakhna.'),
        ],
      },
      {
        id: 'rec-call-stack',
        title: L('Call stack and recursion depth', 'कॉल स्टैक और रिकर्शन गहराई', 'Call stack aur recursion depth'),
        explanation: L(
          'Each active call waits for a smaller call to finish, so the runtime stores information for every depth. Linear-depth recursion typically uses linear stack space; divide-and-conquer depth can be logarithmic.',
          'हर सक्रिय कॉल एक छोटी कॉल के समाप्त होने का इंतज़ार करती है, इसलिए रनटाइम हर गहराई की जानकारी रखता है। रैखिक गहराई सामान्यतः रैखिक स्टैक स्थान लेती है; डिवाइड-एंड-कॉनकर की गहराई लॉगरिदमिक हो सकती है।',
          'Har active call smaller call ke finish hone ka wait karti hai, isliye runtime har depth ki information rakhta hai. Linear depth usually linear stack space leti hai; divide-and-conquer depth logarithmic ho sakti hai.',
        ),
        example: L(
          'Calculating sum(10000) keeps about 10001 frames waiting. An iterative loop needs only a constant number of variables.',
          'sum(10000) में लगभग 10001 फ़्रेम इंतज़ार करते हैं। एक पुनरावृत्त लूप को केवल स्थिर संख्या में चर चाहिए।',
          'sum(10000) mein around 10001 frames wait karte hain. Iterative loop ko sirf constant variables chahiye.',
        ),
        commonMistakes: [
          L('Assuming recursion has O(1) space just because the code declares one variable.', 'यह मान लेना कि सिर्फ़ एक चर होने से रिकर्शन में O(1) स्थान है।', 'Code mein ek variable hai isliye recursion O(1) space leti hai maan lena.'),
          L('Ignoring possible stack overflow for very large depth.', 'बहुत बड़ी गहराई पर स्टैक ओवरफ़्लो को नज़रअंदाज़ करना।', 'Bahut large depth par stack overflow ignore karna.'),
        ],
      },
    ],
    algorithms: [
      {
        id: 'rec-sum-n',
        name: L('Recursive sum', 'रिकर्सिव योग', 'Recursive sum'),
        intuition: L(
          'To add 1 through n, add n to the already computed sum of 1 through n-1. The empty range has sum 0.',
          '1 से n तक जोड़ने के लिए n को 1 से n-1 के योग में जोड़ें। खाली सीमा का योग 0 है।',
          '1 se n tak add karne ke liye n ko 1 se n-1 ke sum mein add karo. Empty range ka sum 0 hota hai.',
        ),
        steps: [
          L('Validate that n is not negative.', 'जाँचें कि n ऋणात्मक नहीं है।', 'Check karo ki n negative nahi hai.'),
          L('If n is 0, return 0.', 'यदि n 0 है, तो 0 लौटाएँ।', 'n 0 ho to 0 return karo.'),
          L('Compute sum(n - 1) recursively.', 'sum(n - 1) को रिकर्सिव रूप से निकालें।', 'sum(n - 1) ko recursively compute karo.'),
          L('Return n plus the smaller result.', 'छोटे परिणाम में n जोड़कर लौटाएँ।', 'Smaller result mein n add karke return karo.'),
        ],
        pseudocode:
          'function sum(n):\n    if n == 0:\n        return 0\n    return n + sum(n - 1)',
        javaImplementation:
          'public static long sumToN(int n) {\n    if (n < 0) throw new IllegalArgumentException("n must be non-negative");\n    if (n == 0) return 0L;\n    return (long) n + sumToN(n - 1);\n}',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
        walkthrough: L(
          'For n = 4, sumToN(4) waits for sumToN(3), 2, 1, and 0. It receives 0, 1, 3, 6, then 10; the result is 10.',
          'n = 4 के लिए sumToN(4) क्रमशः sumToN(3), 2, 1 और 0 का इंतज़ार करता है। उत्तर 0, 1, 3, 6 फिर 10 मिलता है।',
          'n = 4 ke liye sumToN(4) sumToN(3), 2, 1 aur 0 ka wait karta hai. Answers 0, 1, 3, 6 phir 10 milte hain.',
        ),
      },
      {
        id: 'rec-power-of-two',
        name: L('Recursive power of two check', 'रिकर्सिव दो की घात जाँच', 'Recursive power of two check'),
        intuition: L(
          'Every positive power of two becomes 1 after repeated halving. Odd numbers greater than 1 cannot be powers of two.',
          'हर धनात्मक दो की घात बार-बार आधा करने पर 1 बन जाती है। 1 से बड़ी विषम संख्या दो की घात नहीं हो सकती।',
          'Har positive power of two repeatedly half karne par 1 ban jaati hai. 1 se bada odd number power of two nahi ho sakta.',
        ),
        steps: [
          L('Return false if n is less than 1.', 'n 1 से छोटा हो तो false लौटाएँ।', 'n 1 se chhota ho to false return karo.'),
          L('Return true if n is 1.', 'n 1 हो तो true लौटाएँ।', 'n 1 ho to true return karo.'),
          L('If n is odd, return false.', 'n विषम हो तो false लौटाएँ।', 'n odd ho to false return karo.'),
          L('Otherwise recurse with n divided by 2.', 'अन्यथा n को 2 से भाग देकर रिकर्स करें।', 'Otherwise n ko 2 se divide karke recurse karo.'),
        ],
        pseudocode:
          'function isPowerOfTwo(n):\n    if n < 1:\n        return false\n    if n == 1:\n        return true\n    if n is odd:\n        return false\n    return isPowerOfTwo(n / 2)',
        javaImplementation:
          'public static boolean isPowerOfTwo(int n) {\n    if (n < 1) return false;\n    if (n == 1) return true;\n    if ((n & 1) != 0) return false;\n    return isPowerOfTwo(n / 2);\n}',
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(log n)',
        walkthrough: L(
          'For n = 16: 16 is even, recurse with 8, then 4, 2, and 1; the base case returns true.',
          'n = 16 के लिए: 16 सम है, फिर 8, 4, 2 और 1 पर रिकर्स करें; आधार मामला true लौटाता है।',
          'n = 16 ke liye: 16 even hai, phir 8, 4, 2 aur 1 par recurse karo; base case true return karta hai.',
        ),
      },
    ],
    questions: [
      {
        id: 'rec-q-sum-n',
        difficulty: 'easy',
        title: L('Sum from 1 to n recursively', '1 से n तक रिकर्सिव योग', '1 se n tak recursive sum'),
        statement: L(
          'Given a non-negative integer n, return 1 + 2 + ... + n. Implement it recursively.',
          'एक ऋण-रहित पूर्णांक n दिया है। 1 + 2 + ... + n लौटाएँ। इसे रिकर्सिव रूप से लिखें।',
          'Ek non-negative integer n diya hai. 1 + 2 + ... + n return karo. Recursive implementation likho.',
        ),
        examples: [
          { input: 'n = 5', output: '15', explanation: L('1 + 2 + 3 + 4 + 5 = 15.', '1 + 2 + 3 + 4 + 5 = 15.', '1 + 2 + 3 + 4 + 5 = 15.') },
          { input: 'n = 0', output: '0', explanation: L('The empty sum is 0, which is also the base case.', 'खाली योग 0 है, जो आधार मामला भी है।', 'Empty sum 0 hai, jo base case bhi hai.') },
        ],
        constraints: [
          L('0 <= n <= 1000, keeping the recursive depth small and avoiding Java stack overflow.', '0 <= n <= 1000, ताकि रिकर्सिव गहराई छोटी रहे और Java स्टैक ओवरफ़्लो न हो।', '0 <= n <= 1000, taaki recursive depth small rahe aur Java stack overflow na ho.'),
          L('The answer fits in 64-bit signed long.', 'उत्तर 64-बिट साइनित long में आता है।', 'Answer 64-bit signed long mein fit hota hai.'),
        ],
        relatedAlgorithmId: 'rec-sum-n',
      },
      {
        id: 'rec-q-is-power-of-two',
        difficulty: 'medium',
        title: L('Recursive power of two check', 'रिकर्सिव दो की घात जाँच', 'Recursive power of two check'),
        statement: L(
          'Given n, return true when n is positive and can be written as 2^k for an integer k >= 0.',
          'n दिया है। जब n धनात्मक हो और उसे 2^k (पूर्णांक k >= 0) के रूप में लिखा जा सके तो true लौटाएँ।',
          'n diya hai. Agar n positive ho aur 2^k (integer k >= 0) ki form mein likha ja sake to true return karo.',
        ),
        examples: [
          { input: 'n = 16', output: 'true', explanation: L('16 = 2⁴, so it is a power of two.', '16 = 2⁴ है, इसलिए यह दो की घात है।', '16 = 2⁴ hai, isliye yeh power of two hai.') },
          { input: 'n = 18', output: 'false', explanation: L('Repeated halving leaves 9, so it is not a power of two.', 'बार-बार आधा करने पर 9 बचता है, इसलिए यह दो की घात नहीं है।', 'Repeated halving se 9 bachta hai, isliye yeh power of two nahi hai.') },
        ],
        constraints: [
          L('n fits in a 32-bit signed integer.', 'n 32-बिट साइनित पूर्णांक में आता है।', 'n 32-bit signed integer mein fit hota hai.'),
          L('No loop is required for the recursive solution.', 'रिकर्सिव समाधान के लिए लूप आवश्यक नहीं है।', 'Recursive solution ke liye loop required nahi hai.'),
        ],
        relatedAlgorithmId: 'rec-power-of-two',
      },
    ],
  },

  'basic-mathematics': {
    introduction: {
      definition: L(
        'Basic number mathematics uses integers, divisibility, remainders, primes, factors, and modular arithmetic to reason about numeric problems.',
        'मूल संख्या गणित पूर्णांक, विभाज्यता, शेषफल, अभाज्य, गुणनखंड और मॉड्यूलर अंकगणित से संख्यात्मक समस्याएँ सुलझाता है।',
        'Basic number mathematics integers, divisibility, remainders, primes, factors aur modular arithmetic se numeric problems solve karti hai.',
      ),
      whyUse: L(
        'These ideas reduce repeated work, reveal divisibility patterns, and prevent overflow by applying arithmetic properties in a safe order.',
        'ये विचार दोहराया गया काम कम करते हैं, विभाज्यता के पैटर्न दिखाते हैं और सुरक्षित क्रम में गुण लागू करके ओवरफ़्लो रोकते हैं।',
        'Ye ideas repeated work kam karte hain, divisibility patterns dikhate hain aur safe order mein properties apply karke overflow rokate hain.',
      ),
      applications: [
        L('Finding GCD and LCM.', 'GCD और LCM निकालना।', 'GCD aur LCM nikaalna.'),
        L('Checking divisibility and modular conditions.', 'विभाज्यता और मॉड्यूलर शर्तें जाँचना।', 'Divisibility aur modular conditions check karna.'),
        L('Prime tests and cyclic array indices.', 'अभाज्य जाँच और चक्रीय ऐरे इंडेक्स।', 'Prime tests aur cyclic array indices.'),
      ],
    },
    concepts: [
      {
        id: 'math-modulo',
        title: L('Modulo and remainders', 'मॉड्यूलो और शेषफल', 'Modulo aur remainders'),
        explanation: L(
          'a % m is the remainder after dividing a by m. When a is non-negative and m is positive, it satisfies 0 <= r < m. Java % preserves the sign of a, so it can return a negative remainder for negative a.',
          'a % m, a को m से भाग देने पर शेषफल है। जब a ऋण-रहित और m धनात्मक हो, तो 0 <= r < m होता है। Java का % a का चिह्न बनाए रखता है, इसलिए ऋणात्मक a के लिए ऋणात्मक remainder लौट सकता है।',
          'a % m, a ko m se divide karne ke baad remainder hai. Jab a non-negative aur m positive ho, to 0 <= r < m hota hai. Java ka % a ka sign preserve karta hai, isliye negative a ke liye negative remainder return ho sakta hai.',
        ),
        example: L(
          '-3 % 5 is -3 in Java, even though the mathematical remainder 2 is often preferable. Add m and mod again for non-negative wrapping: ((x % m) + m) % m.',
          'Java में -3 % 5 का परिणाम -3 है, जबकि गणितीय शेषफल 2 बेहतर हो सकता है। ऋण-रहित लपेटने के लिए ((x % m) + m) % m लिखें।',
          'Java mein -3 % 5 ka result -3 hai, jabki mathematical remainder 2 better hota hai. Non-negative wrapping ke liye ((x % m) + m) % m use karo.',
        ),
        visual: L(
          'positions: 0 1 2 3 4 0 1 2\nindex 5 in length 5 -> 5 % 5 = 0',
          'स्थान: 0 1 2 3 4 0 1 2\nलंबाई 5 में इंडेक्स 5 -> 5 % 5 = 0',
          'positions: 0 1 2 3 4 0 1 2\nindex 5 in length 5 -> 5 % 5 = 0',
        ),
        commonMistakes: [
          L('Using Java remainder directly for a negative circular index.', 'ऋणात्मक चक्रीय इंडेक्स के लिए Java के remainder को सीधे उपयोग करना।', 'Negative circular index ke liye Java remainder ko directly use karna.'),
          L('Using division instead of modulo for an even/odd test.', 'सम/विषम जाँच में मॉड्यूलो की जगह भाग देना।', 'Even/odd test mein modulo ki jagah division use karna.'),
        ],
      },
      {
        id: 'math-gcd-lcm',
        title: L('GCD and Euclid', 'GCD और यूक्लिड', 'GCD aur Euclid'),
        explanation: L(
          'The greatest common divisor is the largest positive integer dividing both numbers. Euclid\'s algorithm replaces (a, b) with (b, a % b) until b becomes 0.',
          'महत्तम समापवर्तक वह सबसे बड़ी धनात्मक पूर्णांक संख्या है जो दोनों संख्याओं को विभाजित करे। यूक्लिड एल्गोरिद्म (a, b) को (b, a % b) से बदलता है जब तक b 0 न हो।',
          'Greatest common divisor sabse bada positive integer hai jo dono numbers ko divide karta hai. Euclid algorithm (a, b) ko (b, a % b) se replace karta hai until b 0 ho.',
        ),
        example: L(
          'gcd(48, 18) = gcd(18, 12) = gcd(12, 6) = gcd(6, 0) = 6.',
          'gcd(48, 18) = gcd(18, 12) = gcd(12, 6) = gcd(6, 0) = 6.',
          'gcd(48, 18) = gcd(18, 12) = gcd(12, 6) = gcd(6, 0) = 6.',
        ),
        commonMistakes: [
          L('Computing lcm as (a * b) / gcd before considering overflow.', 'ओवरफ़्लो पर विचार किए बिना lcm को (a * b) / gcd लिखना।', 'Overflow consider kiye bina lcm ko (a * b) / gcd likhna.'),
          L('Returning a negative GCD instead of normalizing inputs.', 'इनपुट सामान्य किए बिना ऋणात्मक GCD लौटाना।', 'Inputs normalize kiye bina negative GCD return karna.'),
        ],
      },
    ],
    algorithms: [
      {
        id: 'math-euclid-gcd',
        name: L('Euclidean GCD', 'यूक्लिडीय GCD', 'Euclidean GCD'),
        intuition: L(
          'The remainder has exactly the same common divisors as the pair from which it came. Replacing the larger number with the remainder preserves the GCD and shrinks the pair.',
          'शेषफल के वही सामान्य गुणनखंड होते हैं जो मूल जोड़ी के होते हैं। बड़ी संख्या को शेषफल से बदलने पर GCD नहीं बदलता और जोड़ी सिकुड़ती है।',
          'Remainder ke wohi common divisors hote hain jo original pair ke hote hain. Badi number ko remainder se replace karne par GCD same rehta hai aur pair shrink hoti hai.',
        ),
        steps: [
          L('Convert both values to absolute values for a positive GCD convention.', 'धनात्मक GCD नियम के लिए दोनों मानों को absolute बनाएं।', 'Positive GCD convention ke liye dono values ko absolute banao.'),
          L('While b is not 0, replace (a, b) with (b, a % b).', 'जब तक b 0 न हो, (a, b) को (b, a % b) से बदलें।', 'B 0 na ho, (a, b) ko (b, a % b) se replace karo.'),
          L('Return a as the GCD.', 'GCD के रूप में a लौटाएँ।', 'GCD ke roop mein a return karo.'),
        ],
        pseudocode:
          'function gcd(a, b):\n    make a and b non-negative\n    while b != 0:\n        remainder = a mod b\n        a = b\n        b = remainder\n    return a',
        javaImplementation:
          'public static int gcd(int a, int b) {\n    a = Math.abs(a);\n    b = Math.abs(b);\n    while (b != 0) {\n        int remainder = a % b;\n        a = b;\n        b = remainder;\n    }\n    return a;\n}',
        timeComplexity: 'O(log min(a, b))',
        spaceComplexity: 'O(1)',
        walkthrough: L(
          'For gcd(48, 18): 48 % 18 = 12, 18 % 12 = 6, 12 % 6 = 0, and 6 % 0 is never executed. The final a is 6.',
          'gcd(48, 18) के लिए: 48 % 18 = 12, 18 % 12 = 6, 12 % 6 = 0; 6 % 0 नहीं चलाएँगे। अंतिम a 6 है।',
          'gcd(48, 18) ke liye: 48 % 18 = 12, 18 % 12 = 6, 12 % 6 = 0; 6 % 0 execute nahi hoga. Final a 6 hai.',
        ),
      },
      {
        id: 'math-wrap-index',
        name: L('Modulo wrap-around', 'मॉड्यूलो से चक्रीय इंडेक्स', 'Modulo wrap-around'),
        intuition: L(
          'Division remainder gives the equivalent position inside a cycle of length n. Reducing i and k modulo n first keeps the arithmetic easy to reason about.',
          'भाग का शेषफल n लंबाई के चक्र में समतुल्य स्थान देता है। i और k को पहले n के मॉड्यूलो में घटाने से गणना सरल रहती है।',
          'Division remainder n length ke cycle mein equivalent position deta hai. i aur k ko pehle n modulo mein reduce karne se arithmetic easy rehti hai.',
        ),
        steps: [
          L('Reject n <= 0 because modulo requires a positive divisor.', 'n <= 0 हो तो अस्वीकार करें क्योंकि मॉड्यूलो में धनात्मक भाजक चाहिए।', 'n <= 0 ho to reject karo kyunki modulo mein positive divisor chahiye.'),
          L('Reduce i and k modulo n.', 'i और k को n के मॉड्यूलो में घटाएँ।', 'i aur k ko n modulo mein reduce karo.'),
          L('Compute (iMod + kMod) modulo n.', ' (iMod + kMod) का n मॉड्यूलो निकालें।', '(iMod + kMod) ka n modulo nikalo.'),
          L('Return the resulting position from 0 to n - 1.', '0 से n - 1 तक परिणामी स्थान लौटाएँ।', '0 se n - 1 tak resultant position return karo.'),
        ],
        pseudocode:
          'function wrapIndex(n, i, k):\n    if n <= 0:\n        throw invalid argument\n    iMod = i mod n\n    kMod = k mod n\n    return (iMod + kMod) mod n',
        javaImplementation:
          'public static long wrapIndex(int n, long i, long k) {\n    if (n <= 0) throw new IllegalArgumentException("n must be positive");\n    if (i < 0 || k < 0) throw new IllegalArgumentException("i and k must be non-negative");\n    long iMod = i % n;\n    long kMod = k % n;\n    return (iMod + kMod) % n;\n}',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        walkthrough: L(
          'For n = 5, i = 3, k = 4: iMod = 3, kMod = 4, and (3 + 4) % 5 = 2.',
          'n = 5, i = 3, k = 4 के लिए: iMod = 3, kMod = 4 और (3 + 4) % 5 = 2।',
          'n = 5, i = 3, k = 4 ke liye: iMod = 3, kMod = 4 aur (3 + 4) % 5 = 2.',
        ),
      },
    ],
    questions: [
      {
        id: 'math-q-gcd',
        difficulty: 'easy',
        title: L('Compute GCD', 'GCD निकालें', 'GCD nikalo'),
        statement: L(
          'Given two integers a and b, return their greatest common divisor. Zero and negative input values are not expected in the problem.',
          'दो पूर्णांक a और b दिए हैं। उनका महत्तम समापवर्तक लौटाएँ। समस्या में शून्य या ऋणात्मक इनपुट अपेक्षित नहीं हैं।',
          'Do integers a aur b diye hain. Unka greatest common divisor return karo. Problem mein zero ya negative inputs expected nahi hain.',
        ),
        examples: [
          { input: 'a = 48, b = 18', output: '6', explanation: L('6 is the largest number dividing both 48 and 18.', '6 वह सबसे बड़ी संख्या है जो 48 और 18 दोनों को विभाजित करती है।', '6 woh sabse badi number hai jo 48 aur 18 dono ko divide karti hai.') },
          { input: 'a = 25, b = 10', output: '5', explanation: L('Euclid reduces (25, 10) to (10, 5), then (5, 0).', 'यूक्लिड (25, 10) को (10, 5), फिर (5, 0) तक घटाता है।', 'Euclid (25, 10) ko (10, 5), phir (5, 0) tak reduce karta hai.') },
        ],
        constraints: [
          L('1 <= a, b <= 10^9.', '1 <= a, b <= 10^9.', '1 <= a, b <= 10^9.'),
        ],
        relatedAlgorithmId: 'math-euclid-gcd',
      },
      {
        id: 'math-q-wrap-index',
        difficulty: 'medium',
        title: L('Wrap-around array index', 'घूमता ऐरे इंडेक्स', 'Wrap-around array index'),
        statement: L(
          'For an array of length n, an index i and k forward steps, return (i + k) modulo n. n will be positive.',
          'लंबाई n की ऐरे में इंडेक्स i और k कदम आगे हैं। (i + k) modulo n लौटाएँ। n धनात्मक होगा।',
          'Length n ki array mein index i aur k forward steps hain. (i + k) modulo n return karo. n positive hoga.',
        ),
        examples: [
          { input: 'n = 5, i = 3, k = 4', output: '2', explanation: L('(3 + 4) = 7, and 7 % 5 = 2.', '(3 + 4) = 7 और 7 % 5 = 2 है।', '(3 + 4) = 7 aur 7 % 5 = 2 hai.') },
          { input: 'n = 8, i = 0, k = 16', output: '0', explanation: L('A full number of turns lands back at 0.', 'पूरी संख्या में चक्र लगाने पर फिर से 0 पर आते हैं।', 'Full turns ke baad wapas 0 par aate hain.') },
        ],
        constraints: [
          L('1 <= n <= 10^5.', '1 <= n <= 10^5.', '1 <= n <= 10^5.'),
          L('i and k are non-negative and may be large, but the sum fits in 64-bit signed long.', 'i और k ऋण-रहित हो सकते हैं और बड़े हो सकते हैं, पर योग 64-बिट साइनित long में आता है।', 'i aur k non-negative ho sakte hain aur bade ho sakte hain, but sum 64-bit signed long mein fit hota hai.'),
        ],
        relatedAlgorithmId: 'math-wrap-index',
      },
    ],
  },
}
