import { L } from './text'

export const ARRAYS_LESSONS = {
  arrays: {
    introduction: {
      definition: L(
        'An array stores values in a continuous, index-based sequence. Java arrays have a fixed length and provide O(1) indexed access.',
        'ऐरे किसी क्रम में मानों को निरंतर और इंडेक्स के आधार पर संग्रहीत करता है। जावा ऐरे की लंबाई स्थिर होती है और इंडेक्सेड पहुँच O(1) में मिलती है।',
        'Array values ko continuous, index-based sequence mein store karta hai. Java array ki length fixed hoti hai aur indexed access O(1) mein milta hai.',
      ),
      whyUse: L(
        'Arrays are the simplest way to use memory-efficient sequences and form the base for many indexing, sorting, and window algorithms.',
        'ऐरे क्रम को स्मृति-कुशल तरीके से रखने का सरल माध्यम हैं और कई इंडेक्सिंग, सॉर्टिंग तथा विंडो एल्गोरिद्म की नींव हैं।',
        'Arrays sequence ko memory-efficient tareeke se rakhne ka simple tareeka hain aur kai indexing, sorting aur window algorithms ki base hain.',
      ),
      applications: [
        L('Storing ordered records and sensor readings.', 'क्रमबद्ध रिकॉर्ड और सेंसर रीडिंग संग्रहीत करना।', 'Ordered records aur sensor readings store karna.'),
        L('Scanning data once to find totals or maxima.', 'एक बार स्कैन करके योग या अधिकतम निकालना।', 'Ek baar scan karke totals ya maxima nikaalna.'),
        L('Building and testing two-index patterns.', 'दो इंडेक्स वाले पैटर्न बनाना और अभ्यास करना।', 'Two-index patterns banana aur practice karna.'),
      ],
    },
    concepts: [
      {
        id: 'array-indexed-access',
        title: L('Indexed access', 'इंडेक्सेड पहुँच', 'Indexed access'),
        explanation: L(
          'The index i identifies an element at a fixed offset from the start. Reading or changing nums[i] normally takes constant time.',
          'इंडेक्स i प्रारंभ से निश्चित दूरी पर तत्व बताता है। nums[i] पढ़ना या बदलना सामान्यतः स्थिर समय में होता है।',
          'Index i start se fixed offset par element batata hai. nums[i] read ya change karna normally constant time mein hota hai.',
        ),
        example: L(
          'In nums = [10, 20, 30], nums[0] is 10, nums[1] is 20, and nums.length is 3.',
          'nums = [10, 20, 30] में nums[0] = 10, nums[1] = 20 और nums.length = 3 है।',
          'nums = [10, 20, 30] mein nums[0] = 10, nums[1] = 20 aur nums.length = 3 hai.',
        ),
        visual: L('0:10  1:20  2:30  → index maps directly to a value', '0:10  1:20  2:30  → इंडेक्स सीधे मान से जुड़ता है', '0:10  1:20  2:30  → index seedhe value se judta hai'),
        commonMistakes: [
          L('Using 1-based indexing when Java uses 0-based indexing.', 'Java की 0 से शुरू इंडेक्सिंग के स्थान पर 1 से शुरू करना।', 'Java ki 0-based indexing ki jagah 1-based use karna.'),
          L('Writing nums[i] after i reaches nums.length.', 'i के nums.length पहुँचने के बाद nums[i] पढ़ना।', 'i ke nums.length tak pahunchne ke baad nums[i] read karna.'),
        ],
      },
      {
        id: 'array-in-place-shifting',
        title: L('In-place shifting', 'जगह पर शिफ़्ट', 'In-place shifting'),
        explanation: L(
          'A read and write pointer can compact an array without allocating a second array. The fast pointer scans every position; the slow pointer marks the next write position.',
          'पढ़ने और लिखने के दो पॉइंटर अतिरिक्त ऐरे बनाए बिना डेटा संक्षिप्त कर सकते हैं। तेज़ पॉइंटर हर स्थान देखता है; धीमा अगला लिखने वाला स्थान बताता है।',
          'Read aur write pointers second array banaye bina data compact kar sakte hain. Fast pointer har position dekhta hai; slow next write position batata hai.',
        ),
        example: L(
          'Compacting [1, 1, 2, 2] to [1, 2, ...] keeps unique values and reuses the same array.',
          '[1, 1, 2, 2] को [1, 2, ...] में संक्षिप्त करने से अलग मान रहते हैं और वही ऐरे उपयोग होता है।',
          '[1, 1, 2, 2] ko [1, 2, ...] mein compact karne se unique values rehti hain aur same array reuse hota hai.',
        ),
        commonMistakes: [
          L('Advancing the write pointer even when no value should be retained.', 'जब कोई मान रखना नहीं है तब भी लिखने वाला पॉइंटर बढ़ाना।', 'Jab koi value retain nahi karni tab bhi write pointer aage badhana.'),
          L('Claiming a Java array length has been shortened after an in-place operation.', 'जगह पर बदलाव के बाद Java ऐरे की लंबाई वास्तव में घट गई कहना।', 'In-place operation ke baad Java array ki length sach mein kam ho gayi kehna.'),
        ],
      },
    ],
    algorithms: [
      {
        id: 'array-remove-duplicates',
        name: L('Remove sorted duplicates in place', 'क्रमबद्ध डुप्लिकेट जगह पर हटाना', 'Sorted duplicates in-place hatana'),
        intuition: L(
          'Because equal values are adjacent in a sorted array, keep one copy of each newly seen value.',
          'क्रमबद्ध ऐरे में बराबर मान पास-पास होते हैं, इसलिए हर नया मान केवल एक बार रखें।',
          'Sorted array mein equal values adjacent hote hain, isliye har naya value sirf ek baar rakho.',
        ),
        steps: [
          L('Assume nums is sorted in nondecreasing order.', 'मान लें nums गैर-घटती क्रम में सॉर्ट है।', 'Assume karo nums nondecreasing order mein sorted hai.'),
          L('Return 0 for an empty array.', 'खाली ऐरे के लिए 0 लौटाएँ।', 'Empty array ke liye 0 return karo.'),
          L('Use write index 1 as the position for the next unique value.', 'अगले अद्वितीय मान की स्थिति के लिए लिखने वाला इंडेक्स 1 रखें।', 'Next unique value ki position ke liye write index 1 rakho.'),
          L('Scan from index 1; copy a value only when it differs from the previous value.', 'इंडेक्स 1 से स्कैन करें; मान पिछले से अलग हो तभी कॉपी करें।', 'Index 1 se scan karo; value previous se alag ho to copy karo.'),
          L('Return the write index, which is the number of kept elements.', 'लिखने वाला इंडेक्स लौटाएँ; यही रखे गए तत्वों की संख्या है।', 'Write index return karo; yehi retained elements ki count hai.'),
        ],
        pseudocode: 'write = 1\nfor read from 1 to n - 1:\n  if nums[read] != nums[read - 1]:\n    nums[write] = nums[read]\n    write = write + 1\nreturn write',
        javaImplementation: 'public int removeDuplicates(int[] nums) {\n    if (nums.length == 0) return 0;\n    int write = 1;\n    for (int read = 1; read < nums.length; read++) {\n        if (nums[read] != nums[read - 1]) {\n            nums[write++] = nums[read];\n        }\n    }\n    return write;\n}',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        walkthrough: L(
          'For [1,1,2,2,3], read 1 copies nothing, read 2 copies 2 to position 1, read 2 copies nothing, and read 3 copies 3. The kept prefix is [1,2,3], so the result length is 3.',
          '[1,1,2,2,3] में पहला 1 कॉपी नहीं होता, 2 वाली जगह पर 2 लिखता है, अगला 2 नहीं लिखता और 3 लिखता है। रखा गया prefix [1,2,3] है, इसलिए लंबाई 3 है।',
          '[1,1,2,2,3] mein first 1 copy nahi hota, 2 wale position par 2 likha jaata hai, next 2 nahi likhta aur 3 likhta hai. Retained prefix [1,2,3] hai, so length 3 hai.',
        ),
      },
      {
        id: 'array-running-second-largest',
        name: L('Running second largest', 'चलता हुआ दूसरा सबसे बड़ा', 'Running second largest'),
        intuition: L(
          'Keep the largest and second-largest distinct values seen so far. Each new value updates at most these two candidates.',
          'अब तक मिले सबसे बड़े और दूसरे सबसे बड़े अद्वितीय मान रखें। हर नया मान केवल इन दो उम्मीदवारों को अपडेट कर सकता है।',
          'Ab tak mile largest aur second-largest distinct values rakho. Har naya value sirf in do candidates ko update kar sakta hai.',
        ),
        steps: [
          L('Initialize largest and secondLargest to negative infinity.', 'largest और secondLargest को ऋण अनंत मान दें।', 'Largest aur secondLargest ko negative infinity se initialize karo.'),
          L('Ignore a value that is the same as largest or secondLargest.', 'largest या secondLargest के बराबर मान छोड़ें।', 'Largest ya secondLargest ke barabar value ko ignore karo.'),
          L('If a value exceeds largest, move the old largest to secondLargest and store the value as largest.', 'यदि मान largest से बड़ा है तो पुराना largest secondLargest में रखें और नया मान largest बनाएं।', 'Value largest se bada ho to purana largest secondLargest mein aur naya value largest banao.'),
          L('Otherwise, if it exceeds secondLargest, update secondLargest.', 'अन्यथा यदि यह secondLargest से बड़ा है तो उसे अपडेट करें।', 'Otherwise, value secondLargest se bada ho to secondLargest update karo.'),
          L('Return -1 if fewer than two distinct values were seen.', 'दो अद्वितीय मान न मिलें तो -1 लौटाएँ।', 'Do distinct values na milen to -1 return karo.'),
        ],
        pseudocode: 'largest = negative infinity\nsecond = negative infinity\nfor value in nums:\n  if value == largest or value == second: continue\n  if value > largest:\n    second = largest\n    largest = value\n  else if value > second:\n    second = value\nif second == negative infinity: return -1\nreturn second',
        javaImplementation: 'public int secondLargest(int[] nums) {\n    long largest = Long.MIN_VALUE;\n    long second = Long.MIN_VALUE;\n    for (int value : nums) {\n        if (value == largest || value == second) continue;\n        if (value > largest) {\n            second = largest;\n            largest = value;\n        } else if (value > second) {\n            second = value;\n        }\n    }\n    return second == Long.MIN_VALUE ? -1 : (int) second;\n}',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        walkthrough: L(
          'For [5,2,5,1,7,7], largest becomes 5, then 7 while second becomes 5; the duplicate 5 and 7 updates are ignored, so 5 remains the result.',
          '[5,2,5,1,7,7] में largest पहले 5 फिर 7 होता है और second 5 रहता है; डुप्लिकेट अपडेट छोड़ने पर उत्तर 5 होता है।',
          '[5,2,5,1,7,7] mein largest pehle 5 phir 7 hota hai aur second 5 rehta hai; duplicate updates ignore hone par answer 5 hota hai.',
        ),
      },
    ],
    questions: [
      {
        id: 'array-q-remove-sorted-duplicates',
        difficulty: 'easy',
        title: L('Remove Duplicates from Sorted Array', 'क्रमबद्ध ऐरे से डुप्लिकेट हटाएँ', 'Sorted Array se duplicates hatao'),
        statement: L(
          'Given a sorted array nums, remove duplicates in place and return the number k of unique elements. The first k entries must contain the unique values in sorted order.',
          'दिए गए क्रमबद्ध ऐरे nums से डुप्लिकेट हटाएँ और अद्वितीय तत्वों की संख्या k लौटाएँ। पहले k स्थानों में क्रम में अद्वितीय मान होने चाहिए।',
          'Sorted array nums se duplicates in-place hatao aur unique elements ki count k return karo. Pehle k positions mein unique values sorted order mein honi chahiye.',
        ),
        examples: [
          { input: 'nums = [1,1,2]', output: 'k = 2; nums = [1,2,_]', explanation: L('The duplicate 1 is skipped, and 2 is written next.', 'डुप्लिकेट 1 छोड़ा जाता है और 2 अगली जगह लिखा जाता है।', 'Duplicate 1 skip hota hai aur 2 next position par likha jaata hai.') },
        ],
        constraints: [
          L('nums.length is from 1 to 30000.', 'nums.length 1 से 30000 तक है।', 'nums.length 1 se 30000 tak hai.'),
          L('All values are sorted and fit in a signed 32-bit integer.', 'सभी मान क्रमबद्ध हैं और signed 32-bit integer में हैं।', 'Saare values sorted hain aur signed 32-bit integer mein fit hain.'),
        ],
        relatedAlgorithmId: 'array-remove-duplicates',
        externalUrl: 'https://leetcode.com/problems/remove-duplicates-from-sorted-array/',
      },
      {
        id: 'array-q-second-largest',
        difficulty: 'medium',
        title: L('Second Largest Distinct Value', 'दूसरा सबसे बड़ा अद्वितीय मान', 'Second largest distinct value'),
        statement: L(
          'Given an array, return the second-largest distinct value. Return -1 if there are fewer than two distinct values.',
          'ऐरे में दूसरा सबसे बड़ा अद्वितीय मान लौटाएँ। दो अद्वितीय मान न हों तो -1 लौटाएँ।',
          'Array mein second-largest distinct value return karo. Do distinct values na hon to -1 return karo.',
        ),
        examples: [
          { input: 'nums = [5,2,5,1,7,7]', output: '5', explanation: L('The distinct values are 1, 2, 5, and 7; 5 is second largest.', 'अद्वितीय मान 1, 2, 5 और 7 हैं; 5 दूसरा सबसे बड़ा है।', 'Distinct values 1, 2, 5 aur 7 hain; 5 second largest hai.') },
        ],
        constraints: [
          L('nums.length is from 1 to 10000.', 'nums.length 1 से 10000 तक है।', 'nums.length 1 se 10000 tak hai.'),
          L('Values fit in a signed 32-bit integer.', 'मान signed 32-bit integer में हैं।', 'Values signed 32-bit integer mein fit hain.'),
          L('Duplicates are not counted as separate candidates.', 'डुप्लिकेट को अलग उम्मीदवार नहीं माना जाता।', 'Duplicates ko separate candidates nahi maana jaata.'),
        ],
        relatedAlgorithmId: 'array-running-second-largest',
      },
    ],
  },

  strings: {
    introduction: {
      definition: L(
        'A string is an ordered sequence of characters. Java strings are immutable, so repeated concatenation inside a loop should often use StringBuilder.',
        'स्ट्रिंग अक्षरों का क्रमबद्ध अनुक्रम है। जावा में स्ट्रिंग अपरिवर्तनीय हैं, इसलिए लूप में बार-बार जोड़ने के लिए StringBuilder बेहतर हो सकता है।',
        'String characters ka ordered sequence hai. Java mein string immutable hoti hai, isliye loop mein baar-baar concatenate karne ke liye StringBuilder better ho sakta hai.',
      ),
      whyUse: L(
        'Text problems rely on character counts, index movement, and careful handling of spaces, punctuation, case, and Unicode.',
        'टेक्स्ट समस्याएँ अक्षर गिनती, इंडेक्स गति और स्पेस, विराम चिन्ह, केस तथा यूनिकोड के सावधानीपूर्ण उपचार पर निर्भर हैं।',
        'Text problems character counts, index movement aur spaces, punctuation, case aur Unicode ke careful handling par depend karti hain.',
      ),
      applications: [
        L('Validating and normalizing user text.', 'उपयोगकर्ता टेक्स्ट की जाँच और सामान्यीकरण करना।', 'User text ko validate aur normalize karna.'),
        L('Finding palindromes, anagrams, and repeated substrings.', 'पैलिंड्रोम, एनाग्राम और दोहराए गए सबस्ट्रिंग खोजना।', 'Palindromes, anagrams aur repeated substrings dhundhna.'),
        L('Parsing identifiers and log lines.', 'आइडेंटिफ़ायर और लॉग पंक्तियाँ पार्स करना।', 'Identifiers aur log lines parse karna.'),
      ],
    },
    concepts: [
      {
        id: 'string-immutability',
        title: L('String immutability', 'स्ट्रिंग की अपरिवर्तनीयता', 'String immutability'),
        explanation: L(
          'Java does not change a String object during concatenation. It creates a new value, so appending many times may cause O(n²) copying for naive loops.',
          'जावा Concatenation में String object नहीं बदलता; नया मान बनता है, इसलिए लूप में बार-बार जोड़ने पर सरल तरीका O(n²) कॉपी कर सकता है।',
          'Java concatenation mein String object change nahi karta; naya value banata hai, isliye loop mein baar-baar append karna naive O(n²) copying kar sakta hai.',
        ),
        example: L(
          'Use StringBuilder for repeated appends and convert once with toString().',
          'बार-बार जोड़ने के लिए StringBuilder उपयोग करें और अंत में एक बार toString() लें।',
          'Repeated appends ke liye StringBuilder use karo aur end mein ek baar toString() lo.',
        ),
        commonMistakes: [
          L('Using s = s + c in a large loop without considering copying cost.', 'बड़ी लूप में कॉपी लागत बिना सोचे s = s + c करना।', 'Large loop mein copying cost sochne ke bina s = s + c karna.'),
          L('Trying to mutate a String character by assigning s[i].', 's[i] में मान देकर String अक्षर बदलने की कोशिश करना।', 's[i] assign karke String character mutate karne ki koshish karna.'),
        ],
      },
      {
        id: 'string-end-pointers',
        title: L('End-to-end pointers', 'दोनों सिरों के पॉइंटर', 'End-to-end pointers'),
        explanation: L(
          'For a palindrome, compare the left and right characters while moving inward. Ignore characters only when the problem explicitly defines that normalization.',
          'पैलिंड्रोम के लिए बाएँ और दाएँ अक्षर मिलाएँ और अंदर बढ़ें। अक्षर छोड़ें केवल जब समस्या स्पष्ट रूप से वह नियम दे।',
          'Palindrome ke liye left aur right characters compare karo aur inward move karo. Characters ignore sirf tab karo jab problem explicitly normalization define kare.',
        ),
        example: L(
          'For "A1b!b1a", alphanumeric-only normalized text is "A1bb1a", which reads the same in both directions.',
          '"A1b!b1a" के लिए केवल अक्षर-अंक वाला सामान्य टेक्स्ट "A1bb1a" है, जो दोनों दिशाओं में समान है।',
          '"A1b!b1a" ke liye alphanumeric-only normalized text "A1bb1a" hai, jo dono directions mein same hai.',
        ),
        commonMistakes: [
          L('Removing punctuation before the problem says to ignore it.', 'समस्या न कहे होने पर विराम चिन्ह हटाना।', 'Problem na kahe to punctuation remove karna.'),
          L('Comparing original case differences instead of comparing case-insensitively.', 'केस की मूल भिन्नता को केस-निरपेक्ष तुलना की जगह उपयोग करना।', 'Case differences ko ignore na karke direct compare karna.'),
        ],
      },
    ],
    algorithms: [
      {
        id: 'string-valid-palindrome',
        name: L('Alphanumeric palindrome check', 'अक्षर-अंक पैलिंड्रोम जाँच', 'Alphanumeric palindrome check'),
        intuition: L(
          'Normalize only as the statement requires: skip non-alphanumeric characters and compare letters case-insensitively.',
          'केवल समस्या के अनुसार सामान्य करें: गैर-अक्षर-अंक छोड़ें और अक्षर केस को नजरअंदाज़ करके मिलाएँ।',
          'Problem ke according hi normalize karo: non-alphanumeric skip aur letters ko case-insensitively compare karo.',
        ),
        steps: [
          L('Set left to 0 and right to length minus 1.', 'left को 0 और right को लंबाई माइनस 1 रखें।', 'left ko 0 aur right ko length minus 1 rakho.'),
          L('Move left rightward over characters that are not letters or digits.', 'left को बाएँ से उन अक्षरों के ऊपर बढ़ाएँ जो अक्षर-अंक नहीं हैं।', 'left ko rightward un characters par move karo jo letter/digit nahi hain.'),
          L('Move right leftward over characters that are not letters or digits.', 'right को बाएँ उन अक्षरों के ऊपर घटाएँ जो अक्षर-अंक नहीं हैं।', 'right ko leftward un characters par move karo jo letter/digit nahi hain.'),
          L('Compare lower-case forms; return false on a mismatch.', 'lower-case रूप मिलाएँ; असमानता पर false लौटाएँ।', 'Lower-case forms compare karo; mismatch par false return karo.'),
        ],
        pseudocode: 'left = 0\nright = n - 1\nwhile left < right:\n  while left < right and not alphanumeric(s[left]): left++\n  while left < right and not alphanumeric(s[right]): right--\n  if lowercase(s[left]) != lowercase(s[right]): return false\n  left++\n  right--\nreturn true',
        javaImplementation: 'public boolean isPalindrome(String s) {\n    int left = 0, right = s.length() - 1;\n    while (left < right) {\n        while (left < right && !Character.isLetterOrDigit(s.charAt(left))) left++;\n        while (left < right && !Character.isLetterOrDigit(s.charAt(right))) right--;\n        char a = Character.toLowerCase(s.charAt(left));\n        char b = Character.toLowerCase(s.charAt(right));\n        if (a != b) return false;\n        left++;\n        right--;\n    }\n    return true;\n}',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        walkthrough: L(
          'In "A man: panama", skippable punctuation and spaces are ignored. The remaining letters compare from both ends and match, so the result is true.',
          '"A man: panama" में छोड़ी जाने योग्य विराम और स्पेस नजरअंदाज़ होते हैं। बची अक्षरों की दोनों सिरों से तुलना समान आती है, इसलिए परिणाम true है।',
          '"A man: panama" mein skippable punctuation aur spaces ignore hote hain. Remaining letters dono ends se match karte hain, so result true hai.',
        ),
      },
      {
        id: 'string-run-length-encoding',
        name: L('Maximal run encoding', 'अधिकतम श्रृंखला संक्षिप्तीकरण', 'Maximal run encoding'),
        intuition: L(
          'A maximal run has the same character repeatedly. Advance right until the character changes, append the character and run length, then continue.',
          'अधिकतम श्रृंखला में एक ही अक्षर लगातार आता है। अक्षर बदलने तक right बढ़ाएँ, अक्षर और लंबाई जोड़ें और आगे बढ़ें।',
          'Maximal run mein ek hi character repeatedly aata hai. Character change hone tak right badhao, character aur length append karke aage jao.',
        ),
        steps: [
          L('If the string is empty, return an empty string.', 'स्ट्रिंग खाली हो तो खाली स्ट्रिंग लौटाएँ।', 'String empty ho to empty string return karo.'),
          L('Set left to 0 and scan it as the start of a run.', 'left को 0 रखें और इसे श्रृंखला की शुरुआत मानें।', 'Left ko 0 rakho aur ise run ki starting mano.'),
          L('Move right while the character at right equals the character at left.', 'जब तक right वाला अक्षर left वाले के समान है, right बढ़ाएँ।', 'Right par character left wale ke barabar ho to right badhao.'),
          L('Append one character and right-left, then set left to right.', 'एक अक्षर और right-left जोड़ें, फिर left को right करें।', 'Ek character aur right-left append karo, phir left ko right karo.'),
        ],
        pseudocode: 'left = 0\nresult = empty\nwhile left < n:\n  right = left\n  while right < n and s[right] == s[left]: right++\n  append s[left]\n  append(right - left)\n  left = right\nreturn result',
        javaImplementation: 'public String encodeRuns(String s) {\n    StringBuilder out = new StringBuilder();\n    int left = 0;\n    while (left < s.length()) {\n        int right = left;\n        while (right < s.length() && s.charAt(right) == s.charAt(left)) right++;\n        out.append(s.charAt(left)).append(right - left);\n        left = right;\n    }\n    return out.toString();\n}',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n) for the returned string',
        walkthrough: L(
          'For "aaabbc", the run of a ends at right=3, so append "a3"; b ends at 5, append "b2"; c ends at 6, append "c1".',
          '"aaabbc" में a की श्रृंखला right=3 पर खत्म होती है, इसलिए "a3"; b के लिए "b2"; c के लिए "c1" जुड़ता है।',
          '"aaabbc" mein a ka run right=3 par khatam hota hai, so "a3"; b ke liye "b2"; c ke liye "c1" append hota hai.',
        ),
      },
    ],
    questions: [
      {
        id: 'string-q-valid-palindrome',
        difficulty: 'easy',
        title: L('Valid Palindrome', 'मान्य पैलिंड्रोम', 'Valid Palindrome'),
        statement: L(
          'Return true if s is a palindrome after converting uppercase letters to lowercase and removing all non-alphanumeric characters.',
          'अगर s में बड़े अक्षर छोटे करें और हर गैर-अक्षर-अंक हटाएँ तो पैलिंड्रोम बनता हो तो true लौटाएँ।',
          'Agar s mein uppercase ko lowercase aur saare non-alphanumeric remove karne ke baad palindrome bane to true return karo.',
        ),
        examples: [
          { input: 's = "A man, a plan, a canal: Panama"', output: 'true', explanation: L('After removing non-alphanumeric characters and lowercasing, both ends spell the same text.', 'गैर-अक्षर-अंक हटाकर और lowercase करने के बाद दोनों दिशाएँ वही पाठ देती हैं।', 'Non-alphanumeric remove aur lowercase karne ke baad dono directions same text deti hain.') },
        ],
        constraints: [
          L('s.length is from 1 to 200000.', 's.length 1 से 200000 तक है।', 's.length 1 se 200000 tak hai.'),
          L('The input may contain printable ASCII characters.', 'इनपुट में printable ASCII अक्षर हो सकते हैं।', 'Input mein printable ASCII characters ho sakte hain.'),
        ],
        relatedAlgorithmId: 'string-valid-palindrome',
        externalUrl: 'https://leetcode.com/problems/valid-palindrome/',
      },
      {
        id: 'string-q-repeat-run',
        difficulty: 'easy',
        title: L('Compact Repeated Characters', 'दोहराए अक्षर संक्षिप्त करें', 'Repeated characters compress karo'),
        statement: L(
          'Return a string containing each maximal run followed by its length. For example, "aaabbc" becomes "a3b2c1".',
          'हर लगातार चलने वाली श्रृंखला को अक्षर और उसकी गिनती में लौटाएँ। उदाहरण: "aaabbc" → "a3b2c1"।',
          'Har maximal run ko character aur uski count mein return karo. Example: "aaabbc" -> "a3b2c1".',
        ),
        examples: [
          { input: 's = "aaabbc"', output: '"a3b2c1"', explanation: L('a occurs three times, b twice, and c once.', 'a तीन बार, b दो बार और c एक बार आता है।', 'a teen baar, b do baar aur c ek baar aata hai.') },
        ],
        constraints: [
          L('The string length is from 1 to 10000.', 'स्ट्रिंग लंबाई 1 से 10000 तक है।', 'String length 1 se 10000 tak hai.'),
          L('Assume the input contains printable ASCII characters.', 'मान लें इनपुट printable ASCII अक्षर रखता है।', 'Assume karo input printable ASCII characters rakhta hai.'),
        ],
        relatedAlgorithmId: 'string-run-length-encoding',
      },
    ],
  },

  'two-pointers': {
    introduction: {
      definition: L(
        'The two-pointers pattern uses two indexes to scan a sequence together. It is often used on sorted arrays or at opposite ends of a string.',
        'दो-पॉइंटर पैटर्न दो इंडेक्स से एक क्रम को साथ-साथ स्कैन करता है। यह अक्सर क्रमबद्ध ऐरे या स्ट्रिंग के विपरीत सिरों पर होता है।',
        'Two-pointers pattern ek sequence ko do indexes se saath scan karta hai. Ye mostly sorted arrays ya string ke opposite ends par use hota hai.',
      ),
      whyUse: L(
        'It replaces nested scans with a monotonic movement rule, often reducing time from O(n²) to O(n).',
        'यह नेस्टेड स्कैन को एक दिशात्मक आंदोलन नियम से बदलता है और अक्सर O(n²) को O(n) कर देता है।',
        'Ye nested scans ko ek monotonic movement rule se replace karta hai aur aksar O(n²) ko O(n) kar deta hai.',
      ),
      applications: [
        L('Finding pairs in sorted arrays.', 'क्रमबद्ध ऐरे में जोड़े ढूँढना।', 'Sorted arrays mein pairs dhundhna.'),
        L('Reversing or comparing text in place.', 'पाठ को जगह पर पलटना या मिलाना।', 'Text ko in-place reverse ya compare karna.'),
        L('Partitioning data around a boundary.', 'सीमा के आधार पर डेटा बाँटना।', 'Boundary ke around data partition karna.'),
      ],
    },
    concepts: [
      {
        id: 'two-pointers-opposite',
        title: L('Opposite-end pointers', 'विपरीत-सिरे वाले पॉइंटर', 'Opposite-end pointers'),
        explanation: L(
          'Left starts at 0 and right at n - 1. A comparison decides which pointer can be safely moved toward the center.',
          'left 0 पर और right n - 1 पर शुरू होता है। तुलना बताती है कि कौन सा पॉइंटर सुरक्षित रूप से केंद्र की ओर बढ़ सकता है।',
          'left 0 par aur right n-1 par start hota hai. Comparison batati hai ki kaunsa pointer safely center ki taraf move ho sakta hai.',
        ),
        example: L(
          'For sorted [1,2,4,6] and target 8, the sum 1+6 is 7, so move left inward. The next sum 2+6 is 8.',
          'क्रमबद्ध [1,2,4,6] और लक्ष्य 8 में 1+6 = 7 है, इसलिए left अंदर बढ़ाएँ। अगला योग 2+6 = 8 है।',
          'Sorted [1,2,4,6] aur target 8 mein 1+6 = 7 hai, isliye left inward move karo. Next sum 2+6 = 8 hai.',
        ),
        commonMistakes: [
          L('Using opposite pointers on an unsorted pair-sum array without sorting or a stated alternate structure.', 'जोड़े योग के लिए unsorted ऐरे पर बिना सॉर्ट या स्पष्ट वैकल्पिक संरचना के विपरीत पॉइंटर चलाना।', 'Pair sum ke liye unsorted array par bina sorting ya alternate structure ke opposite pointers use karna.'),
          L('Moving both pointers when only one side is responsible for the mismatch.', 'जब केवल एक दिशा असमानता जिम्मेदार हो तब दोनों पॉइंटर बढ़ाना।', 'Jab mismatch ke liye sirf ek side responsible ho tab dono pointers move karna.'),
        ],
      },
      {
        id: 'two-pointers-same-direction',
        title: L('Same-direction pointers', 'एक-दिशा वाले पॉइंटर', 'Same-direction pointers'),
        explanation: L(
          'A fast pointer reads every input position while a slow pointer writes only accepted positions. This is useful for filtering and partitioning.',
          'तेज़ पॉइंटर हर इनपुट स्थान पढ़ता है जबकि धीमा पॉइंटर केवल स्वीकार किए गए स्थान लिखता है। यह छाँटने और विभाजन में उपयोगी है।',
          'Fast pointer har input position read karta hai aur slow pointer sirf accepted positions write karta hai. Ye filtering aur partitioning mein useful hai.',
        ),
        example: L(
          'To keep nonzero values in place, copy nums[read] to nums[write] only when it is nonzero.',
          'गैर-शून्य मान जगह पर रखने के लिए nums[read] केवल शून्य न हो तब nums[write] में कॉपी करें।',
          'Nonzero values ko in-place rakhne ke liye nums[read] ko nums[write] mein sirf tab copy karo jab wo nonzero ho.',
        ),
        commonMistakes: [
          L('Writing data during the scan without preserving the fast pointer read state.', 'तेज़ पॉइंटर की पढ़ी हुई स्थिति सुरक्षित किए बिना लिखना।', 'Fast pointer ki read state preserve kiye bina overwrite karna.'),
          L('Returning the array length instead of the slow pointer count.', 'ऐरे की पूरी लंबाई लौटाना जबकि धीमे पॉइंटर की गिनती चाहिए।', 'Slow pointer count ki jagah poori array length return karna.'),
        ],
      },
    ],
    algorithms: [
      {
        id: 'two-pointers-pair-sum-sorted',
        name: L('Two-sum in sorted array', 'क्रमबद्ध ऐरे में दो योग', 'Sorted array mein two-sum'),
        intuition: L(
          'Sorting makes the sum of the ends monotonic. Move left for a smaller index result or right for a larger index result as needed.',
          'सॉर्टिंग से सिरों का योग नियमबद्ध होता है। अगर योग छोटा है तो left बढ़ाएँ, बड़ा है तो right घटाएँ।',
          'Sorting se ends ka sum monotonic hota hai. Sum chhota ho to left badhao, bada ho to right ghatao.',
        ),
        steps: [
          L('Assume nums is sorted in nondecreasing order.', 'मान लें nums गैर-घटती क्रम में सॉर्ट है।', 'Assume karo nums nondecreasing order mein sorted hai.'),
          L('Set left to 0 and right to n minus 1.', 'left को 0 और right को n माइनस 1 रखें।', 'left ko 0 aur right ko n minus 1 rakho.'),
          L('If sum equals target, return true or the pair.', 'योग लक्ष्य के बराबर हो तो true या जोड़ा लौटाएँ।', 'Sum target ke barabar ho to true ya pair return karo.'),
          L('If sum is smaller, increase left.', 'योग छोटा हो तो left बढ़ाएँ।', 'Sum chhota ho to left badhao.'),
          L('If sum is larger, decrease right.', 'योग बड़ा हो तो right घटाएँ।', 'Sum bada ho to right ghatao.'),
        ],
        pseudocode: 'left = 0\nright = n - 1\nwhile left < right:\n  sum = nums[left] + nums[right]\n  if sum == target: return true\n  if sum < target: left++\n  else: right--\nreturn false',
        javaImplementation: 'public boolean hasPair(int[] nums, int target) {\n    int left = 0, right = nums.length - 1;\n    while (left < right) {\n        long sum = (long) nums[left] + nums[right];\n        if (sum == target) return true;\n        if (sum < target) left++;\n        else right--;\n    }\n    return false;\n}',
        timeComplexity: 'O(n) after sorting; O(n) when sorting is already done',
        spaceComplexity: 'O(1) extra if the input is already sorted',
        walkthrough: L(
          'For [1,2,4,6] and target 8, 1+6=7 moves left, 2+6=8 succeeds. No other pair needs to be checked.',
          '[1,2,4,6] और लक्ष्य 8 में 1+6=7 से left बढ़ता है, 2+6=8 पर सफल होता है। दूसरा कोई जोड़ा नहीं देखना पड़ता।',
          '[1,2,4,6] aur target 8 mein 1+6=7 se left badhta hai, 2+6=8 par success milta hai. Koi aur pair check nahi karna.',
        ),
      },
      {
        id: 'two-pointers-end-comparison',
        name: L('End-to-end palindrome scan', 'सिरों से पैलिंड्रोम स्कैन', 'End-to-end palindrome scan'),
        intuition: L(
          'A palindrome is symmetric, so matching left and right characters eliminates the need to build a reversed copy.',
          'पैलिंड्रोम सममित होता है, इसलिए बाएँ-दाएँ अक्षर मिलाने से उलटी कॉपी बनाने की जरूरत नहीं।',
          'Palindrome symmetric hota hai, isliye left-right characters match karke reversed copy ki zarurat nahi.',
        ),
        steps: [
          L('Set left to 0 and right to the final character index.', 'left को 0 और right को अंतिम अक्षर के इंडेक्स पर रखें।', 'Left ko 0 aur right ko final character index par rakho.'),
          L('While left is less than right, compare s[left] and s[right].', 'left, right से छोटा हो तब s[left] और s[right] मिलाएँ।', 'Left right se chhota ho to s[left] aur s[right] compare karo.'),
          L('Return false on a case-sensitive mismatch.', 'केस-सेंसिटिव असमानता पर false लौटाएँ।', 'Case-sensitive mismatch par false return karo.'),
          L('Move both pointers inward after a match.', 'मिलान के बाद दोनों पॉइंटर अंदर बढ़ाएँ।', 'Match ke baad dono pointers inward move karo.'),
          L('Return true if the pointers meet or cross.', 'पॉइंटर मिल जाएँ या पार हो जाएँ तो true लौटाएँ।', 'Pointers meet ya cross karen to true return karo.'),
        ],
        pseudocode: 'left = 0\nright = n - 1\nwhile left < right:\n  if s[left] != s[right]: return false\n  left++\n  right--\nreturn true',
        javaImplementation: 'public boolean isPalindromePlain(String s) {\n    int left = 0, right = s.length() - 1;\n    while (left < right) {\n        if (s.charAt(left) != s.charAt(right)) return false;\n        left++;\n        right--;\n    }\n    return true;\n}',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        walkthrough: L(
          'For "racecar", left and right both read r, then a, then c, and the middle character remains; all comparisons match, so the result is true.',
          '"racecar" में left/right पहले r, फिर a, फिर c पढ़ते हैं और बीच का अक्षर बचता है; सभी मिलते हैं, इसलिए true है।',
          '"racecar" mein left/right pehle r, phir a, phir c read karte hain aur middle character bachta hai; sab match karte hain, so result true hai.',
        ),
      },
    ],
    questions: [
      {
        id: 'two-pointers-q-two-sum-ii',
        difficulty: 'medium',
        title: L('Two Sum II - Input Array Is Sorted', 'सॉर्टेड ऐरे में दो योग II', 'Sorted Array mein Two Sum II'),
        statement: L(
          'Given a 1-indexed sorted array numbers and target, return 1-indexed positions of two entries that sum to target. Exactly one valid answer is guaranteed, and the same entry cannot be reused.',
          '1 से इंडेक्स वाला क्रमबद्ध ऐरे numbers और लक्ष्य दिया है। योग लक्ष्य बनने वाली दो प्रविष्टियों के 1-आधारित स्थान लौटाएँ। एक सही उत्तर निश्चित है और प्रविष्टि दो बार नहीं लेनी।',
          '1-based sorted array numbers aur target diya hai. Sum target banane wali do entries ki 1-based positions return karo. Ek valid answer guaranteed hai aur same entry reuse nahi karni.',
        ),
        examples: [
          { input: 'numbers = [2,7,11,15], target = 9', output: '[1,2]', explanation: L('Numbers at positions 1 and 2 sum to 9.', 'स्थान 1 और 2 के मान का योग 9 है।', 'Position 1 aur 2 ki values ka sum 9 hai.') },
        ],
        constraints: [
          L('numbers.length is from 2 to 3000.', 'numbers.length 2 से 3000 तक है।', 'numbers.length 2 se 3000 tak hai.'),
          L('The array is sorted in nondecreasing order.', 'ऐरे गैर-घटती क्रम में सॉर्ट है।', 'Array nondecreasing order mein sorted hai.'),
          L('Exactly one valid pair exists, and values fit in a signed 32-bit integer.', 'ठीक एक मान्य जोड़ा है और मान signed 32-bit integer में हैं।', 'Exactly ek valid pair hai aur values signed 32-bit integer mein hain.'),
        ],
        relatedAlgorithmId: 'two-pointers-pair-sum-sorted',
        externalUrl: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/',
      },
      {
        id: 'two-pointers-q-palindrome',
        difficulty: 'easy',
        title: L('String Palindrome by Pointers', 'पॉइंटर से स्ट्रिंग पैलिंड्रोम', 'Pointers se string palindrome'),
        statement: L(
          'Given an ordinary ASCII string with no ignored characters, return true if it reads the same forward and backward, using left and right pointers.',
          'कोई छोड़ा जाने वाला अक्षर न रखने वाली ASCII स्ट्रिंग दिए जाने पर left और right पॉइंटर से लौटाएँ कि आगे-पीछे वही पाठ है या नहीं।',
          'Koi ignored character na ho aisi ASCII string di hai; left aur right pointers se return karo ki forward aur backward same hai ya nahi.',
        ),
        examples: [
          { input: 's = "racecar"', output: 'true', explanation: L('The first and last characters match repeatedly until the pointers meet.', 'पहला और आखिरी अक्षर बार-बार मिलते हैं जब तक पॉइंटर मिलते हैं।', 'Pehla aur last character repeatedly match karte hain jab tak pointers meet karte hain.') },
        ],
        constraints: [
          L('s.length is from 1 to 10000.', 's.length 1 से 10000 तक है।', 's.length 1 se 10000 tak hai.'),
          L('The input is case-sensitive unless the problem states otherwise.', 'जब तक कोई अलग नियम न हो, इनपुट केस-सेंसिटिव है।', 'Problem mein otherwise na kaha ho to input case-sensitive hai.'),
        ],
        relatedAlgorithmId: 'two-pointers-end-comparison',
      },
    ],
  },

  'sliding-window': {
    introduction: {
      definition: L(
        'A sliding window maintains a contiguous range whose left and right boundaries move over an array or string.',
        'स्लाइडिंग विंडो एक सतत सीमा रखती है जिसकी बाएँ और दाएँ सीमाएँ ऐरे या स्ट्रिंग पर चलती हैं।',
        'Sliding window ek contiguous range maintain karti hai jinke left aur right boundaries array ya string par move karte hain.',
      ),
      whyUse: L(
        'Instead of rebuilding a sum or state for every subarray, it adds the entering element and removes the exiting element.',
        'हर उप-ऐरे के लिए योग या स्थिति दोबारा बनाने के बजाय अंदर आने वाला जोड़ते और बाहर जाने वाला हटाते हैं।',
        'Har subarray ke liye sum ya state dobara build karne ki jagah entering element add aur exiting element remove karte hain.',
      ),
      applications: [
        L('Fixed-length averages and maxima.', 'स्थिर लंबाई के औसत और अधिकतम।', 'Fixed-length averages aur maxima.'),
        L('Longest or shortest valid substrings.', 'सबसे लंबी या छोटी मान्य सबस्ट्रिंग।', 'Longest ya shortest valid substrings.'),
        L('Subarrays satisfying a count or sum constraint.', 'गिनती या योग बाधा वाले उप-ऐरे।', 'Subarrays satisfying count ya sum constraint.'),
      ],
    },
    concepts: [
      {
        id: 'sliding-window-fixed',
        title: L('Fixed-size window', 'स्थिर आकार की विंडो', 'Fixed-size window'),
        explanation: L(
          'If k is fixed, sum the first k elements once. Then for each next index i, add nums[i] and subtract nums[i-k].',
          'k स्थिर हो तो पहले k तत्वों का योग एक बार लें। फिर हर अगले i के लिए nums[i] जोड़ें और nums[i-k] घटाएँ।',
          'K fixed ho to pehle k elements ka sum ek baar lo. Phir har next i ke liye nums[i] add aur nums[i-k] subtract karo.',
        ),
        example: L(
          'For [2,1,5,1,3,2], k=3, the first sum is 8. Sliding right gives 7, then 9, then 6.',
          '[2,1,5,1,3,2], k=3 के लिए पहला योग 8 है। दाएँ सरकाने पर 7, फिर 9, फिर 6 मिलता है।',
          '[2,1,5,1,3,2], k=3 ke liye first sum 8 hai. Right slide karne par 7, phir 9, phir 6 milta hai.',
        ),
        commonMistakes: [
          L('Subtracting an old element more than once or before adding the new element in the wrong order.', 'पुराने तत्व को दो बार घटाना या गलत क्रम में घटाना।', 'Old element ko twice subtract karna ya wrong order mein subtract karna.'),
          L('Running the algorithm when k is greater than the array length.', 'k के ऐरे की लंबाई से अधिक होने पर एल्गोरिद्म चलाना।', 'K array length se bada ho to algorithm chalana.'),
        ],
      },
      {
        id: 'sliding-window-variable',
        title: L('Variable-size window', 'परिवर्तनीय आकार की विंडो', 'Variable-size window'),
        explanation: L(
          'Expand right to observe a candidate state. While the state violates or satisfies a stopping rule, shrink left and update the answer.',
          'अंदाज के लिए right बढ़ाएँ। स्थिति बाधा तोड़ती हो या रुकने की शर्त पूरी करती हो तो left घटाएँ और उत्तर अपडेट करें।',
          'Candidate state observe karne ke liye right expand karo. State constraint violate kare ya stopping rule satisfy kare to left shrink aur answer update karo.',
        ),
        example: L(
          'For longest unique substring, extending right may add a repeated character. Move left until that character is gone from the window.',
          'सबसे लंबी अद्वितीय सबस्ट्रिंग में right बढ़ने पर अक्षर दोहर सकता है। left तब तक बढ़ाएँ जब वह अक्षर विंडो से हट जाए।',
          'Longest unique substring mein right expand karne par character repeat ho sakta hai. left tab tak badhao jab tak wo character window se na hat jaye.',
        ),
        commonMistakes: [
          L('Moving right again before the window state has been restored after moving left.', 'left हटाने के बाद स्थिति दोबारा बहाल किए बिना right बढ़ाना।', 'Left se shrink karne ke baad window state restore kiye bina right badhana.'),
          L('Updating the best result before the window has the required validity.', 'विंडो मान्य होने से पहले सबसे अच्छा उत्तर लिखना।', 'Window valid hone se pehle best answer update karna.'),
        ],
      },
    ],
    algorithms: [
      {
        id: 'sliding-window-max-sum-k',
        name: L('Maximum average of fixed window', 'स्थिर विंडो का अधिकतम औसत', 'Fixed window ka maximum average'),
        intuition: L(
          'Track the sum of each fixed-size window by removing its outgoing value and adding the incoming value. Divide the largest sum by k to get the largest average.',
          'हर स्थिर आकार की विंडो का योग बाहर जाने वाला मान घटाकर और अंदर आने वाला जोड़कर रखें। सबसे बड़ा औसत पाने के लिए सबसे बड़े योग को k से भाग दें।',
          'Har fixed-size window ka sum outgoing value hata kar aur incoming value add karke track karo. Maximum average ke liye largest sum ko k se divide karo.',
        ),
        steps: [
          L('Verify k is from 1 through nums.length.', 'जाँचें k 1 से nums.length तक है।', 'Verify karo k 1 se nums.length tak hai.'),
          L('Sum the first k values.', 'पहले k मानों का योग लें।', 'Pehle k values ka sum lo.'),
          L('Set the best sum to that first sum.', 'सबसे अच्छा योग पहली विंडो पर रखें।', 'Best sum ko first window sum rakho.'),
          L('For i from k to n-1, add nums[i] and subtract nums[i-k].', 'i को k से n-1 तक बढ़ाएँ, nums[i] जोड़ें और nums[i-k] घटाएँ।', 'i ko k se n-1 tak badhao, nums[i] add aur nums[i-k] subtract karo.'),
          L('Update the best sum and return best divided by k.', 'सबसे अच्छा योग अपडेट करें और k से भाग देकर लौटाएँ।', 'Best sum update karo aur k se divide karke return karo.'),
        ],
        pseudocode: 'if k <= 0 or k > n: return no result\nwindowSum = sum(nums[0] to nums[k - 1])\nbest = windowSum\nfor i from k to n - 1:\n  windowSum = windowSum + nums[i] - nums[i - k]\n  best = maximum(best, windowSum)\nreturn best / k',
        javaImplementation: 'public double findMaxAverage(int[] nums, int k) {\n    if (k <= 0 || k > nums.length) return 0.0;\n    long window = 0;\n    for (int i = 0; i < k; i++) window += nums[i];\n    long best = window;\n    for (int i = k; i < nums.length; i++) {\n        window += (long) nums[i] - nums[i - k];\n        best = Math.max(best, window);\n    }\n    return best / (double) k;\n}',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        walkthrough: L(
          'For [1,12,-5,-6,50,3] with k=4, the largest window sum is 51. Dividing by 4 gives a maximum average of 12.75.',
          '[1,12,-5,-6,50,3] और k=4 के लिए सबसे बड़ा विंडो योग 51 है। 4 से भाग देने पर अधिकतम औसत 12.75 मिलता है।',
          '[1,12,-5,-6,50,3] aur k=4 ke liye largest window sum 51 hai. 4 se divide karne par maximum average 12.75 milta hai.',
        ),
      },
      {
        id: 'sliding-window-longest-unique',
        name: L('Longest unique substring', 'सबसे लंबी अद्वितीय सबस्ट्रिंग', 'Longest unique substring'),
        intuition: L(
          'Use right to extend the window and left to remove characters until every character in the window is unique.',
          'right से विंडो बढ़ाएँ और जब तक हर अक्षर अद्वितीय न हो left से अक्षर हटाएँ।',
          'Right se window extend karo aur jab tak har character unique na ho left se characters hatao.',
        ),
        steps: [
          L('Create an empty map of character to its latest index.', 'अक्षर से उसके नवीनतम इंडेक्स का खाली मैप बनाएं।', 'Character se latest index ka empty map banao.'),
          L('Set left to 0 and best to 0.', 'left को 0 और best को 0 रखें।', 'Left ko 0 aur best ko 0 rakho.'),
          L('Scan right from 0 through n-1.', 'right को 0 से n-1 तक स्कैन करें।', 'Right ko 0 se n-1 tak scan karo.'),
          L('If s[right] was seen at or after left, move left past that latest index.', 'अगर s[right] left पर या उसके बाद दिखा हो तो left को उस नवीनतम इंडेक्स के बाद रखें।', 'S[right] left par ya uske baad dikha ho to left ko us latest index ke baad rakho.'),
          L('Update the latest index and best with the current window length.', 'नवीनतम इंडेक्स और current window length से best अपडेट करें।', 'Latest index aur current window length se best update karo.'),
        ],
        pseudocode: 'left = 0\nbest = 0\nlatest = empty map\nfor right from 0 to n - 1:\n  if latest contains s[right] and latest[s[right]] >= left:\n    left = latest[s[right]] + 1\n  latest[s[right]] = right\n  best = maximum(best, right - left + 1)\nreturn best',
        javaImplementation: 'import java.util.HashMap;\nimport java.util.Map;\n\npublic int lengthOfLongestSubstring(String s) {\n    Map<Character, Integer> latest = new HashMap<>();\n    int left = 0, best = 0;\n    for (int right = 0; right < s.length(); right++) {\n        char c = s.charAt(right);\n        Integer old = latest.get(c);\n        if (old != null && old >= left) left = old + 1;\n        latest.put(c, right);\n        best = Math.max(best, right - left + 1);\n    }\n    return best;\n}',
        timeComplexity: 'O(n) average time',
        spaceComplexity: 'O(min(n, charset))',
        walkthrough: L(
          'In "abcabcbb", the best reaches 3 for "abc". When a repeats at index 3, left moves to 1; later windows remain bounded and 3 stays the maximum.',
          '"abcabcbb" में "abc" पर best 3 होता है। इंडेक्स 3 पर a दोहराए तो left 1 पर जाता है; बाकी विंडो सीमित रहती हैं और अधिकतम 3 रहता है।',
          '"abcabcbb" mein "abc" par best 3 hota hai. Index 3 par a repeat ho to left 1 par jaata hai; baaki windows bounded rehti hain aur maximum 3 rehta hai.',
        ),
      },
    ],
    questions: [
      {
        id: 'sliding-window-q-longest-unique',
        difficulty: 'medium',
        title: L('Longest Substring Without Repeating Characters', 'दोहराव रहित सबसे लंबी सबस्ट्रिंग', 'Repeating character ke bina longest substring'),
        statement: L(
          'Given a string s, find the length of the longest substring containing no repeated characters.',
          'स्ट्रिंग s में वह सबसे लंबी सबस्ट्रिंग खोजें जिसमें कोई अक्षर दोहराया नहीं गया हो।',
          'String s mein longest substring dhundo jisme koi character repeat na ho.',
        ),
        examples: [
          { input: 's = "abcabcbb"', output: '3', explanation: L('The answer is "abc", whose length is 3.', 'उत्तर "abc" है जिसकी लंबाई 3 है।', 'Answer "abc" hai jiski length 3 hai.') },
        ],
        constraints: [
          L('s.length is from 0 to 50000.', 's.length 0 से 50000 तक है।', 's.length 0 se 50000 tak hai.'),
          L('Characters may include English letters, digits, symbols, and spaces.', 'अक्षरों में अंग्रेजी अक्षर, अंक, चिन्ह और स्पेस हो सकते हैं।', 'Characters mein English letters, digits, symbols aur spaces ho sakte hain.'),
        ],
        relatedAlgorithmId: 'sliding-window-longest-unique',
        externalUrl: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
      },
      {
        id: 'sliding-window-q-max-average',
        difficulty: 'easy',
        title: L('Maximum Average Subarray of Size k', 'आकार k का अधिकतम औसत उप-ऐरे', 'Size k ka maximum average subarray'),
        statement: L(
          'Given nums and an integer k, return the maximum average over all contiguous subarrays of length k.',
          'nums और पूर्णांक k दिए हैं। लंबाई k के सभी सतत उप-ऐरे में अधिकतम औसत लौटाएँ।',
          'Nums aur integer k diye hain. Length k ki saari contiguous subarrays mein maximum average return karo.',
        ),
        examples: [
          { input: 'nums = [1,12,-5,-6,50,3], k = 4', output: '12.75', explanation: L('The subarray [12,-5,-6,50] has sum 51 and average 12.75.', 'उप-ऐरे [12,-5,-6,50] का योग 51 और औसत 12.75 है।', 'Subarray [12,-5,-6,50] ka sum 51 aur average 12.75 hai.') },
        ],
        constraints: [
          L('nums.length is from 1 to 10000.', 'nums.length 1 से 10000 तक है।', 'nums.length 1 se 10000 tak hai.'),
          L('k is from 1 through nums.length.', 'k 1 से nums.length तक है।', 'K 1 se nums.length tak hai.'),
          L('Values fit in a signed 32-bit integer.', 'मान signed 32-bit integer में हैं।', 'Values signed 32-bit integer mein hain.'),
        ],
        relatedAlgorithmId: 'sliding-window-max-sum-k',
        externalUrl: 'https://leetcode.com/problems/maximum-average-subarray-i/',
      },
    ],
  },

  'prefix-sum': {
    introduction: {
      definition: L(
        'A prefix sum stores totals from the start of an array. The difference of two prefix values gives the sum of a contiguous range.',
        'प्रीफ़िक्स योग ऐरे के प्रारंभ से चलता योग रखता है। दो प्रीफ़िक्स मानों का अंतर किसी सतत रेंज का योग देता है।',
        'Prefix sum array ke start se running totals store karta hai. Do prefix values ka difference kisi contiguous range ka sum deta hai.',
      ),
      whyUse: L(
        'It turns repeated range sums into constant-time queries after one O(n) preprocessing pass. Combined with a hashmap it can count subarrays involving negative values.',
        'एक O(n) पूर्व-प्रसंस्करण के बाद बार-बार रेंज योग को स्थिर समय का प्रश्न बनाता है। हैशमैप के साथ ऋणात्मक मान वाले उप-ऐरे भी गिन सकते हैं।',
        'Ek O(n) preprocessing pass ke baad repeated range sums ko constant-time queries bana deta hai. Hashmap ke saath negative values wale subarrays bhi count kar sakte hain.',
      ),
      applications: [
        L('Fast range-sum queries.', 'तेज़ रेंज-योग प्रश्न।', 'Fast range-sum queries.'),
        L('Counting subarrays with a target sum, including negative values.', 'ऋणात्मक मान सहित लक्ष्य योग वाले उप-ऐरे गिनना।', 'Negative values sahit target sum wale subarrays count karna.'),
        L('Preprocessing rectangle sums in matrices.', 'मैट्रिक्स में आयत योग का पूर्व-संसाधन।', 'Matrices mein rectangle sums ka preprocessing.'),
      ],
    },
    concepts: [
      {
        id: 'prefix-sum-range',
        title: L('Range sum identity', 'रेंज योग का सूत्र', 'Range sum identity'),
        explanation: L(
          'Build prefix[0]=0 and prefix[i+1]=prefix[i]+nums[i]. For 0-based L through R, sum(prefix[R+1]-prefix[L]).',
          'prefix[0]=0 और prefix[i+1]=prefix[i]+nums[i] बनाएं। 0-आधारित L से R तक योग prefix[R+1]-prefix[L] है।',
          'prefix[0]=0 aur prefix[i+1]=prefix[i]+nums[i] banao. 0-based L se R tak sum prefix[R+1]-prefix[L] hai.',
        ),
        example: L(
          'For [2,3,7,1], prefix is [0,2,5,12,13]. Sum from index 1 to 3 is 13-2=11.',
          '[2,3,7,1] का prefix [0,2,5,12,13] है। इंडेक्स 1 से 3 का योग 13-2=11 है।',
          '[2,3,7,1] ka prefix [0,2,5,12,13] hai. Index 1 se 3 ka sum 13-2=11 hai.',
        ),
        visual: L('[0, 2, 5, 12, 13] → prefix[R+1] - prefix[L]', '[0, 2, 5, 12, 13] → prefix[R+1] - prefix[L]', '[0, 2, 5, 12, 13] -> prefix[R+1] - prefix[L]'),
        commonMistakes: [
          L('Using prefix[R]-prefix[L] when the prefix array must include prefix[0]=0.', 'prefix[0]=0 वाले prefix array में prefix[R]-prefix[L] गलत तरीके से लगाना।', 'prefix[0]=0 wale prefix array mein prefix[R]-prefix[L] galat use karna.'),
          L('Forgetting overflow when an int sum can exceed 32-bit limits.', 'int योग 32-बिट सीमा पार करे तो overflow भूलना।', 'Int sum 32-bit limit cross kare to overflow bhool jana.'),
        ],
      },
      {
        id: 'prefix-sum-hashmap',
        title: L('Prefix sum with hashmap', 'हैशमैप के साथ प्रीफ़िक्स योग', 'Hashmap ke saath prefix sum'),
        explanation: L(
          'As prefix P is scanned, count prior prefixes equal to P-k. Put the empty prefix P=0 in the map first to include subarrays starting at index 0.',
          'P्रीफ़िक्स P चलते समय P-k के पुराने prefix गिनें। index 0 से शुरू उप-ऐरे के लिए पहले खाली P=0 दर्ज करें।',
          'Prefix P scan karte waqt P-k ke pehle prefixes count karo. Index 0 se start hone wale subarray ke liye pehle empty P=0 daalo.',
        ),
        example: L(
          'For nums=[1,-1,2] and k=2, the prefix totals are 0, 1, 0, 2. At the final total 2, the two earlier zero totals identify two valid subarrays: [1,-1,2] and [2].',
          'nums=[1,-1,2] और k=2 के prefix योग 0, 1, 0, 2 हैं। अंतिम योग 2 पर पहले के दो शून्य योग दो मान्य उप-ऐरे बताते हैं: [1,-1,2] और [2]।',
          'Nums=[1,-1,2] aur k=2 ke prefix totals 0, 1, 0, 2 hain. Final total 2 par pehle ke dono zero totals do valid subarrays batate hain: [1,-1,2] aur [2].',
        ),
        commonMistakes: [
          L('Adding P-k to the answer without first counting earlier prefixes in the map.', 'मैप में पुराने prefix गिनने से पहले P-k को उत्तर में जोड़ना।', 'Map mein previous prefixes count karne se pehle P-k ko answer mein add karna.'),
          L('Assuming negative values require a sorted array; the hashmap does not.', 'ऋणात्मक मानों के लिए सॉर्टेड ऐरे चाहिए मान लेना; हैशमैप को नहीं चाहिए।', 'Negative values ke liye sorted array chahiye maan lena; hashmap ko nahi chahiye.'),
        ],
      },
    ],
    algorithms: [
      {
        id: 'prefix-sum-count-subarrays-k',
        name: L('Count subarrays with sum k', 'योग k वाले उप-ऐरे गिनना', 'Sum k wale subarrays count karna'),
        intuition: L(
          'Each subarray is the difference between an earlier prefix and the current prefix. A hashmap counts earlier differences in O(1) average time.',
          'हर उप-ऐरे पुराने और वर्तमान प्रीफ़िक्स का अंतर है। हैशमैप पुराने अंतर औसत O(1) में गिनता है।',
          'Har subarray pehle aur current prefix ka difference hai. Hashmap previous differences ko average O(1) mein count karta hai.',
        ),
        steps: [
          L('Create a hashmap and insert prefix 0 with count 1.', 'हैशमैप बनाकर prefix 0 की गिनती 1 रखें।', 'Hashmap banao aur prefix 0 ki count 1 rakho.'),
          L('Keep currentPrefix starting at 0 and answer at 0.', 'currentPrefix को 0 और answer को 0 रखें।', 'currentPrefix ko 0 aur answer ko 0 rakho.'),
          L('Add each nums value to currentPrefix.', 'हर nums मान को currentPrefix में जोड़ें।', 'Har nums value ko currentPrefix mein add karo.'),
          L('Read the count for currentPrefix-k and add it to answer.', 'currentPrefix-k की गिनती पढ़कर answer में जोड़ें।', 'currentPrefix-k ki count read karke answer mein add karo.'),
          L('Increment currentPrefix in the hashmap for later subarrays.', 'बाद के उप-ऐरे के लिए currentPrefix की गिनती बढ़ाएँ।', 'Baad ke subarrays ke liye currentPrefix ki count increment karo.'),
        ],
        pseudocode: 'map = map with 0:1\nprefix = 0\nanswer = 0\nfor value in nums:\n  prefix = prefix + value\n  answer = answer + count(map, prefix - k)\n  increment count(map, prefix)\nreturn answer',
        javaImplementation: 'import java.util.HashMap;\nimport java.util.Map;\n\npublic int subarraySum(int[] nums, int k) {\n    Map<Long, Integer> counts = new HashMap<>();\n    counts.put(0L, 1);\n    long prefix = 0;\n    int answer = 0;\n    for (int value : nums) {\n        prefix += value;\n        answer += counts.getOrDefault(prefix - k, 0);\n        counts.put(prefix, counts.getOrDefault(prefix, 0) + 1);\n    }\n    return answer;\n}',
        timeComplexity: 'O(n) average time',
        spaceComplexity: 'O(n) for distinct prefix sums',
        walkthrough: L(
          'For nums=[1,1,1], k=2: prefixes are 1,2,3. The empty prefix 0 first makes 0→2 count, and 1→3 adds the second pair, giving 2 subarrays.',
          'nums=[1,1,1], k=2 में prefix 1,2,3 हैं। P-k के lookup से prefix जोड़ी 0→2 और 1→3 मिलती हैं, इसलिए 2 उप-ऐरे मिलते हैं।',
          'Nums=[1,1,1], k=2 mein prefixes 1,2,3 hain. P-k lookup se prefix pairs 0→2 aur 1→3 milte hain, isliye 2 subarrays milte hain.',
        ),
      },
      {
        id: 'prefix-sum-range-query',
        name: L('Immutable range sum query', 'अपरिवर्तनीय रेंज योग प्रश्न', 'Immutable range sum query'),
        intuition: L(
          'Store prefix sums once, then every inclusive range sum is the difference between two prefix entries.',
          'प्रीफ़िक्स योग एक बार रखिए, फिर हर inclusive रेंज योग दो प्रीफ़िक्स प्रविष्टियों का अंतर है।',
          'Prefix sums ek baar store karo, phir har inclusive range sum do prefix entries ka difference hai.',
        ),
        steps: [
          L('Create prefix with length nums.length + 1.', 'nums.length + 1 लंबाई का prefix बनाएं।', 'Nums.length + 1 length ka prefix banao.'),
          L('Set prefix[0] to 0.', 'prefix[0] को 0 रखें।', 'Prefix[0] ko 0 rakho.'),
          L('Build prefix[i+1] as prefix[i] plus nums[i].', 'prefix[i+1] को prefix[i] + nums[i] बनाएं।', 'Prefix[i+1] ko prefix[i] + nums[i] banao.'),
          L('For a range left to right, return prefix[right+1] minus prefix[left].', 'left से right रेंज के लिए prefix[right+1] माइनस prefix[left] लौटाएँ।', 'Left se right range ke liye prefix[right+1] minus prefix[left] return karo.'),
        ],
        pseudocode: 'prefix = array of length n + 1\nprefix[0] = 0\nfor i from 0 to n - 1:\n  prefix[i + 1] = prefix[i] + nums[i]\nsumRange(left, right) = prefix[right + 1] - prefix[left]',
        javaImplementation: 'class NumArray {\n    private final long[] prefix;\n\n    public NumArray(int[] nums) {\n        prefix = new long[nums.length + 1];\n        for (int i = 0; i < nums.length; i++) prefix[i + 1] = prefix[i] + nums[i];\n    }\n\n    public long sumRange(int left, int right) {\n        return prefix[right + 1] - prefix[left];\n    }\n}',
        timeComplexity: 'O(n) preprocessing, O(1) per query',
        spaceComplexity: 'O(n)',
        walkthrough: L(
          'For [-2,0,3,-5,2,-1], prefix is [0,-2,-2,1,-4,-2,-3]. The range 0-2 has prefix[3]-prefix[0]=1-0=1.',
          '[-2,0,3,-5,2,-1] के लिए prefix [0,-2,-2,1,-4,-2,-3] है। रेंज 0-2 का योग prefix[3]-prefix[0]=1-0=1 है।',
          '[-2,0,3,-5,2,-1] ke liye prefix [0,-2,-2,1,-4,-2,-3] hai. Range 0-2 ka sum prefix[3]-prefix[0]=1-0=1 hai.',
        ),
      },
    ],
    questions: [
      {
        id: 'prefix-sum-q-range-sum',
        difficulty: 'easy',
        title: L('Range Sum Query - Immutable', 'रेंज योग प्रश्न - अपरिवर्तनीय', 'Range Sum Query - Immutable'),
        statement: L(
          'Build an immutable prefix array from nums. For each inclusive 0-based range [left,right], return nums[left]+...+nums[right].',
          'nums से अपरिवर्तनीय प्रीफ़िक्स ऐरे बनाएं। हर inclusive 0-आधारित रेंज [left,right] का योग लौटाएँ।',
          'Nums se immutable prefix array banao. Har inclusive 0-based range [left,right] ka sum return karo.',
        ),
        examples: [
          { input: 'nums = [-2,0,3,-5,2,-1], sumRange(0,2)', output: '1', explanation: L('-2 + 0 + 3 equals 1.', '-2 + 0 + 3 का योग 1 है।', '-2 + 0 + 3 ka sum 1 hai.') },
        ],
        constraints: [
          L('nums.length is from 1 to 10000.', 'nums.length 1 से 10000 तक है।', 'nums.length 1 se 10000 tak hai.'),
          L('Ranges are inclusive and valid for the 0-based array.', 'रेंज inclusive हैं और 0-आधारित ऐरे में मान्य हैं।', 'Ranges inclusive hain aur 0-based array mein valid hain.'),
        ],
        relatedAlgorithmId: 'prefix-sum-range-query',
        externalUrl: 'https://leetcode.com/problems/range-sum-query-immutable/',
      },
      {
        id: 'prefix-sum-q-subarray-sum-k',
        difficulty: 'medium',
        title: L('Subarray Sum Equals K', 'उप-ऐरे योग K के बराबर', 'Subarray Sum K ke barabar'),
        statement: L(
          'Count the contiguous subarrays whose sum equals k. The input may contain negative values.',
          'उन सतत उप-ऐरों की गिनती करें जिनका योग k है। इनपुट में ऋणात्मक मान हो सकते हैं।',
          'Un contiguous subarrays ki count karo jinka sum k hai. Input mein negative values ho sakti hain.',
        ),
        examples: [
          { input: 'nums = [1,1,1], k = 2', output: '2', explanation: L('The subarrays [1,1] at positions 0-1 and 1-2 both sum to 2.', 'स्थान 0-1 और 1-2 के [1,1] दोनों का योग 2 है।', 'Positions 0-1 aur 1-2 ke [1,1] dono ka sum 2 hai.') },
        ],
        constraints: [
          L('nums.length is from 1 to 20000.', 'nums.length 1 से 20000 तक है।', 'nums.length 1 se 20000 tak hai.'),
          L('nums[i] and k fit in a signed 32-bit integer.', 'nums[i] और k signed 32-bit integer में हैं।', 'nums[i] aur k signed 32-bit integer mein hain.'),
          L('Values can be negative, zero, or positive.', 'मान ऋणात्मक, शून्य या धनात्मक हो सकते हैं।', 'Values negative, zero ya positive ho sakti hain.'),
        ],
        relatedAlgorithmId: 'prefix-sum-count-subarrays-k',
        externalUrl: 'https://leetcode.com/problems/subarray-sum-equals-k/',
      },
    ],
  },

  hashing: {
    introduction: {
      definition: L(
        'Hashing converts a key into a bucket location. A hash table provides average O(1) insertion and lookup, while collisions require a handling strategy.',
        'हैशिंग कुंजी को बकेट स्थान में बदलती है। हैश टेबल औसतन O(1) में डालना और खोजना देती है, जबकि टक्कर के लिए अलग नियम चाहिए।',
        'Hashing key ko bucket location mein convert karti hai. Hash table average O(1) insertion aur lookup deti hai, collision ke liye handling strategy chahiye.',
      ),
      whyUse: L(
        'A map remembers earlier values and their counts, so one-pass solutions avoid repeated linear searches.',
        'मैप पुराने मान और उनकी गिनती याद रखता है, इसलिए एक पास समाधान बार-बार रैखिक खोज नहीं करता।',
        'Map previous values aur unki counts yaad rakhta hai, isliye one-pass solution repeated linear search nahi karta.',
      ),
      applications: [
        L('Two-sum and complement lookup.', 'दो योग और पूरक मान खोज।', 'Two-sum aur complement lookup.'),
        L('Frequency counts and duplicate detection.', 'आवृत्ति गिनती और डुप्लिकेट पहचान।', 'Frequency counts aur duplicate detection.'),
        L('Grouping equal normalized keys, such as anagrams.', 'समान सामान्य कुंजी जैसे एनाग्राम के समूह बनाना।', 'Equal normalized keys jaise anagrams ko group karna.'),
      ],
    },
    concepts: [
      {
        id: 'hash-average-complexity',
        title: L('Average lookup cost', 'औसत लुकअप लागत', 'Average lookup cost'),
        explanation: L(
          'With a well-distributed hash function and a reasonable load factor, a table usually finds a key in O(1) average time. Worst-case collision behavior can be O(n) for a chain.',
          'अच्छी तरह बंटी हैश फ़ंक्शन और उचित load factor पर टेबल औसतन O(1) में कुंजी खोजती है। टक्कर की खराब स्थिति में chain के लिए O(n) हो सकता है।',
          'Well-distributed hash function aur reasonable load factor ke saath table average O(1) mein key dhundhti hai. Worst-case collision ke liye chain mein O(n) ho sakta hai.',
        ),
        example: L(
          'For integer lookup, store value→index. When scanning x, check whether target-x is already in the map.',
          'पूर्णांक लुकअप में value→index रखें। x स्कैन करते समय जाँचें कि target-x पहले मैप में है या नहीं।',
          'Integer lookup mein value->index rakho. X scan karte waqt check karo target-x pehle map mein hai ya nahi.',
        ),
        visual: L('key → hash(key) mod buckets → one expected bucket', 'कुंजी → hash(key) mod buckets → एक अनुमानित बकेट', 'key -> hash(key) mod buckets -> ek expected bucket'),
        commonMistakes: [
          L('Calling all hash-table operations worst-case O(1).', 'हैश-टेबल की हर प्रक्रिया को worst-case O(1) कहना।', 'Saari hash-table operations ko worst-case O(1) kehna.'),
          L('Ignoring collision and load-factor assumptions in complexity claims.', 'जटिलता बताते समय collision और load-factor मान को नज़रअंदाज़ करना।', 'Complexity kehte waqt collision aur load-factor assumptions ignore karna.'),
        ],
      },
      {
        id: 'hash-fixed-alphabet',
        title: L('Fixed alphabet counts', 'स्थिर वर्णमाला गिनती', 'Fixed alphabet counts'),
        explanation: L(
          'For lowercase English letters, a 26-length array is predictable and only O(26)=O(1) extra space. A general character set requires a hashmap or Unicode-aware counts.',
          'छोटे अंग्रेजी अक्षरों के लिए 26-लंबाई ऐरे स्थिर है और केवल O(26)=O(1) अतिरिक्त जगह है। सामान्य वर्णमाला में हैशमैप या यूनिकोड-अनुसार गिनती चाहिए।',
          'Lowercase English letters ke liye 26-length array predictable aur O(26)=O(1) extra space hai. General character set ke liye hashmap ya Unicode-aware counts chahiye.',
        ),
        example: L(
          "Count 'a' at index 0 and 'z' at index 25 for the fixed alphabet [a-z].",
          "स्थिर वर्णमाला [a-z] में 'a' इंडेक्स 0 और 'z' इंडेक्स 25 पर गिनें।",
          "Fixed alphabet [a-z] mein 'a' index 0 aur 'z' index 25 par count karo.",
        ),
        commonMistakes: [
          L('Claiming O(1) space for arbitrary Unicode frequencies while using a map that grows with character variety.', 'वर्ण विविधता बढ़ने वाले मैप का उपयोग करते हुए arbitrary Unicode आवृत्ति को O(1) कहना।', 'Character variety ke saath map grow hone par arbitrary Unicode frequency ko O(1) kehna.'),
          L('Treating uppercase and lowercase as identical when the problem distinguishes them.', 'समस्या अलग रखे तो बड़े और छोटे अक्षर समान मान लेना।', 'Problem distinguish kare tab bhi uppercase aur lowercase ko same maan lena.'),
        ],
      },
    ],
    algorithms: [
      {
        id: 'hashing-two-sum',
        name: L('Two-sum hashmap', 'दो योग हैशमैप', 'Two-sum hashmap'),
        intuition: L(
          'As a value arrives, the needed complement is target minus that value. If the complement was seen earlier, a pair is complete.',
          'मान आते समय जरूरी पूरक target माइनस मान होता है। पूरक पहले मिल चुका हो तो जोड़ा बनता है।',
          'Value aate waqt required complement target minus value hota hai. Complement pehle mil chuka ho to pair complete hai.',
        ),
        steps: [
          L('Create an empty map from value to index.', 'value से index का खाली मैप बनाएं।', 'Value se index ka empty map banao.'),
          L('Scan nums from left to right.', 'nums को बाएँ से दाएँ स्कैन करें।', 'Nums ko left se right scan karo.'),
          L('Compute complement = target - nums[i].', 'पूरक = target - nums[i] निकालें।', 'Complement = target - nums[i] calculate karo.'),
          L('If complement is in the map, return the old and new indexes.', 'पूरक मैप में हो तो पुराना और नया इंडेक्स लौटाएँ।', 'Complement map mein ho to old aur new indexes return karo.'),
          L('Otherwise store nums[i] with i.', 'अन्यथा nums[i] को i के साथ रखें।', 'Otherwise nums[i] ko i ke saath store karo.'),
        ],
        pseudocode: 'map = empty map\nfor i from 0 to n - 1:\n  complement = target - nums[i]\n  if map contains complement:\n    return [map[complement], i]\n  map[nums[i]] = i\nreturn no pair',
        javaImplementation: 'import java.util.HashMap;\nimport java.util.Map;\n\npublic int[] twoSum(int[] nums, int target) {\n    Map<Long, Integer> seen = new HashMap<>();\n    for (int i = 0; i < nums.length; i++) {\n        long complement = (long) target - nums[i];\n        Integer old = seen.get(complement);\n        if (old != null) return new int[]{old, i};\n        seen.put((long) nums[i], i);\n    }\n    return new int[0];\n}',
        timeComplexity: 'O(n) average time',
        spaceComplexity: 'O(n) for stored indexes',
        walkthrough: L(
          'For nums=[2,7,11,15], target=9: i=0 stores 2, i=1 needs 2 and finds index 0, so [0,1] is the result.',
          'nums=[2,7,11,15], लक्ष्य 9 में i=0 पर 2 रखा जाता है; i=1 पर पूरक 2 मिलता है और इंडेक्स 0 लौटता है, इसलिए [0,1] उत्तर है।',
          'Nums=[2,7,11,15], target=9 mein i=0 par 2 store hota hai; i=1 par complement 2 milta hai aur index 0 milta hai, so [0,1] answer hai.',
        ),
      },
      {
        id: 'hashing-anagram-signature',
        name: L('Hash anagrams by signature', 'हस्ताक्षर से एनाग्राम हैश करना', 'Signature se anagrams hash karna'),
        intuition: L(
          'Anagrams have the same multiset of characters, so sorting lowercase letters or counting fixed 26-letter frequencies creates the same key.',
          'एनाग्राम में अक्षरों का बहु-समुच्चय समान होता है, इसलिए अक्षर सॉर्ट करना या 26 अक्षरों की गिनती समान कुंजी बनाती है।',
          'Anagrams mein character multiset same hota hai, isliye lowercase letters sort karna ya 26-letter frequencies count karna same key banata hai.',
        ),
        steps: [
          L('Create a map from a canonical character signature to a list of strings.', 'कैनोनिकल अक्षर हस्ताक्षर से स्ट्रिंग सूची तक मैप बनाएं।', 'Canonical character signature se string list tak map banao.'),
          L('For each string, sort its characters into an ascending signature.', 'हर स्ट्रिंग के अक्षर सॉर्ट करके ascending हस्ताक्षर बनाएं।', 'Har string ke characters sort karke ascending signature banao.'),
          L('For lowercase English input, a 26-count string is also an alternative canonical key.', 'छोटे अंग्रेजी इनपुट के लिए 26 गिनती वाला स्ट्रिंग भी वैकल्पिक कानोनिकल कुंजी है।', 'Lowercase English input ke liye 26-count string bhi alternative canonical key hai.'),
          L('Append the original string to the list at that signature.', 'वास्तविक स्ट्रिंग को उसी हस्ताक्षर वाली सूची में जोड़ें।', 'Original string ko usi signature wali list mein append karo.'),
          L('Return all map values as groups.', 'मैप की सभी values को समूहों के रूप में लौटाएँ।', 'Map ki saari values ko groups ke roop mein return karo.'),
        ],
        pseudocode: 'groups = empty map of signature to list\nfor text in strs:\n  chars = characters(text)\n  sort(chars)\n  signature = joined(chars)\n  append text to groups[signature]\nreturn values(groups)',
        javaImplementation: 'import java.util.ArrayList;\nimport java.util.Arrays;\nimport java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\n\npublic List<List<String>> groupAnagrams(String[] strs) {\n    Map<String, List<String>> groups = new HashMap<>();\n    for (String text : strs) {\n        char[] chars = text.toCharArray();\n        Arrays.sort(chars);\n        String signature = new String(chars);\n        groups.computeIfAbsent(signature, k -> new ArrayList<>()).add(text);\n    }\n    return new ArrayList<>(groups.values());\n}',
        timeComplexity: 'O(n * m log m) for n strings of maximum length m',
        spaceComplexity: 'O(n * m) for strings and signatures',
        walkthrough: L(
          '"eat", "tea", and "ate" sort to "aet" and share one map key. "tan" and "nat" sort to "ant", while "bat" sorts to "abt".',
          '"eat", "tea", और "ate" सॉर्ट होकर "aet" बनते हैं और एक कुंजी रखते हैं। "tan"/"nat" "ant" बनते हैं; "bat" "abt" बनता है।',
          '"eat", "tea", aur "ate" sort hokar "aet" banate hain aur ek key share karte hain. "tan"/"nat" "ant" banate hain; "bat" "abt" banata hai.',
        ),
      },
    ],
    questions: [
      {
        id: 'hashing-q-two-sum',
        difficulty: 'easy',
        title: L('Two Sum', 'दो योग', 'Two Sum'),
        statement: L(
          'Given nums and target, return the indexes of two entries that add to target. Exactly one valid pair is assumed, and the same index cannot be reused.',
          'nums और target दिए हैं। योग target बनने वाले दो प्रविष्टियों के इंडेक्स लौटाएँ। एक मान्य जोड़ा माना जाता है और वही इंडेक्स दो बार नहीं लेना।',
          'Nums aur target diye hain. Sum target banane wali do entries ke indexes return karo. Ek valid pair assume karte hain aur same index reuse nahi kar sakte.',
        ),
        examples: [
          { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: L('nums[0] + nums[1] = 9.', 'nums[0] + nums[1] = 9 है।', 'nums[0] + nums[1] = 9 hai.') },
        ],
        constraints: [
          L('nums.length is from 2 to 10000.', 'nums.length 2 से 10000 तक है।', 'nums.length 2 se 10000 tak hai.'),
          L('Exactly one pair exists and values fit in a signed 32-bit integer.', 'ठीक एक जोड़ा है और मान signed 32-bit integer में हैं।', 'Exactly ek pair hai aur values signed 32-bit integer mein hain.'),
        ],
        relatedAlgorithmId: 'hashing-two-sum',
        externalUrl: 'https://leetcode.com/problems/two-sum/',
      },
      {
        id: 'hashing-q-group-anagrams',
        difficulty: 'medium',
        title: L('Group Anagrams', 'एनाग्राम समूह बनाएं', 'Anagrams ko group karo'),
        statement: L(
          'Group strings that contain the same letters with the same frequencies. Lowercase English letters are assumed for the canonical anagram example.',
          'उन स्ट्रिंग को समूहित करें जिनमें अक्षर और उनकी गिनती समान हो। उदाहरण के लिए छोटे अंग्रेजी अक्षर मानते हैं।',
          'Un strings ko group karo jinke letters aur frequencies same hon. Canonical example ke liye lowercase English letters assume karte hain.',
        ),
        examples: [
          { input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["eat","tea","ate"],["tan","nat"],["bat"]]', explanation: L('Each inner group has the same sorted character signature.', 'हर अंदर का समूह समान सॉर्टेड अक्षर हस्ताक्षर रखता है।', 'Har inner group ka same sorted character signature hai.') },
        ],
        constraints: [
          L('strs.length is from 1 to 10000.', 'strs.length 1 से 10000 तक है।', 'strs.length 1 se 10000 tak hai.'),
          L('For this canonical problem, strings contain lowercase English letters.', 'इस canonical समस्या में स्ट्रिंग छोटे अंग्रेजी अक्षर रखती हैं।', 'Is canonical problem mein strings lowercase English letters rakhti hain.'),
        ],
        relatedAlgorithmId: 'hashing-anagram-signature',
        externalUrl: 'https://leetcode.com/problems/group-anagrams/',
      },
    ],
  },
}
