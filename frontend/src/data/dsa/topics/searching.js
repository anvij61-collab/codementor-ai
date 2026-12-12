import { L } from '../text'

export const searchingTopics = [
  {
    id: 'binary-search',
    categoryId: 'searching-sorting',
    difficulty: 'beginner',
    estimatedMinutes: 45,
    name: L('Binary Search', 'बाइनरी सर्च', 'Binary Search'),
    description: L(
      'Find a value in sorted data by repeatedly discarding the half that cannot contain it.',
      'सॉर्ट किए डेटा में हर चरण पर उस आधे हिस्से को हटाकर मान खोजें जिसमें उत्तर हो ही नहीं सकता।',
      'Sorted data mein har step par us half ko hatao jahan answer ho hi nahi sakta.',
    ),
    prerequisites: ['arrays', 'time-complexity'],
    introduction: {
      definition: L(
        'Binary search compares a target with the middle item of a sorted range, then keeps only the half where the target could still be.',
        'बाइनरी सर्च लक्ष्य की तुलना सॉर्ट की गई रेंज के बीच वाले तत्व से करती है, फिर केवल वही आधा रखती है जहाँ लक्ष्य हो सकता है।',
        'Binary search target ko sorted range ke middle item se compare karti hai, phir sirf wahi half rakhti hai jahan target mil sakta hai.',
      ),
      whyUse: L(
        'It reduces the remaining candidates by about half per comparison, so large sorted collections need far fewer checks than a scan.',
        'हर तुलना में बचे हुए उम्मीदवार लगभग आधे हो जाते हैं, इसलिए बड़ी सॉर्ट की गई सूची में linear scan से बहुत कम जाँच लगती हैं।',
        'Har comparison ke baad candidates lagbhag aadhe ho jaate hain, isliye badi sorted list mein scan se bahut kam checks lagte hain.',
      ),
      applications: [
        L('Looking up a key in a sorted index or dictionary.', 'सॉर्ट किए index या dictionary में key ढूँढना।', 'Sorted index ya dictionary mein key dhoondhna.'),
        L('Finding the first value that satisfies a monotonic condition, such as a minimum feasible capacity.', 'ऐसी पहली value खोजना जो monotonic शर्त पूरी करे, जैसे न्यूनतम संभव capacity।', 'Aisi pehli value dhoondhna jo monotonic condition poori kare, jaise minimum feasible capacity.'),
      ],
    },
    concepts: [
      {
        id: 'binary-search-sorted-range',
        title: L('The sorted-range requirement', 'सॉर्टेड रेंज की ज़रूरत', 'Sorted range ki zaroorat'),
        explanation: L(
          'The elimination step is valid only when values are ordered. If the middle value is smaller than the target, every value before it is also too small; discard that whole prefix.',
          'हिस्सा हटाने का नियम तभी सही है जब मान क्रम में हों। यदि बीच का मान लक्ष्य से छोटा है, तो उससे पहले के सभी मान भी छोटे होंगे; पूरा शुरुआती हिस्सा हटाएँ।',
          'Half discard karna tabhi sahi hai jab values order mein hon. Middle value target se chhoti ho, to usse pehle sab bhi chhote honge; poora prefix hata do.',
        ),
        example: L(
          'In [2, 5, 8, 12, 16], searching for 12 lets us discard [2, 5, 8] after comparing with 8.',
          '[2, 5, 8, 12, 16] में 12 खोजते समय 8 से तुलना के बाद [2, 5, 8] हटाया जा सकता है।',
          '[2, 5, 8, 12, 16] mein 12 dhoondhte hue 8 se compare karke [2, 5, 8] hata sakte hain.',
        ),
        visual: L(
          '[2, 5, 8, 12, 16]  target=12\n             ^ compare 8\n                  [12, 16]  keep this half',
          '[2, 5, 8, 12, 16]  लक्ष्य=12\n             ^ 8 से तुलना\n                  [12, 16]  यही आधा रखें',
          '[2, 5, 8, 12, 16]  target=12\n             ^ 8 se compare\n                  [12, 16]  yahi half rakho',
        ),
        commonMistakes: [
          L('Applying binary search to unsorted values without sorting or another proven monotonic property.', 'बिना sort किए या किसी सिद्ध monotonic गुण के unsorted मानों पर binary search चलाना।', 'Unsorted values par bina sort ya proven monotonic property ke binary search chalana.'),
          L('Forgetting that sorting first costs time and may change original positions.', 'पहले sorting की लागत और original positions बदलने की बात भूलना।', 'Pehle sort karne ka time aur original positions badalne ki baat bhoolna.'),
        ],
      },
      {
        id: 'binary-search-boundaries',
        title: L('Maintain a clear boundary invariant', 'सीमाओं का नियम स्पष्ट रखें', 'Boundary invariant clear rakho'),
        explanation: L(
          'With an inclusive interval [low, high], every possible answer remains inside the interval. Each unsuccessful comparison removes mid, so the next bound must move to mid + 1 or mid - 1.',
          'Inclusive interval [low, high] में हर संभावित उत्तर इसी सीमा के अंदर रहता है। असफल तुलना में mid हट जाता है, इसलिए अगली सीमा mid + 1 या mid - 1 होनी चाहिए।',
          'Inclusive interval [low, high] mein har possible answer isi range mein rehta hai. Comparison fail ho to mid remove hota hai, isliye next bound mid + 1 ya mid - 1 hota hai.',
        ),
        example: L(
          'For [1, 4, 7, 9] and target 6, comparisons move the interval from [0, 3] to [0, 1] to [1, 1], then to [2, 1], which is empty.',
          '[1, 4, 7, 9] और लक्ष्य 6 पर सीमा [0, 3] से [0, 1], फिर [1, 1], और अंत में [2, 1] तक जाती है; यह खाली है।',
          '[1, 4, 7, 9] aur target 6 mein range [0, 3] se [0, 1], phir [1, 1], aur aakhir [2, 1] hoti hai; yeh empty hai.',
        ),
        visual: L(
          'low=0                 high=3\n[ 1,  4,  7,  9 ]\n             mid=2; 7 > 6, so high=1',
          'low=0                 high=3\n[ 1,  4,  7,  9 ]\n             mid=2; 7 > 6, इसलिए high=1',
          'low=0                 high=3\n[ 1,  4,  7,  9 ]\n             mid=2; 7 > 6, toh high=1',
        ),
        commonMistakes: [
          L('Using low < high with an inclusive interval can skip the last candidate.', 'Inclusive सीमा के साथ low < high रखने से आख़िरी उम्मीदवार छूट सकता है।', 'Inclusive range ke saath low < high rakhne se last candidate skip ho sakta hai.'),
          L('Moving high to mid or low to mid without changing the interval can cause an infinite loop.', 'सीमा बदले बिना high=mid या low=mid करने से infinite loop हो सकता है।', 'Range ko aage badhaye bina high=mid ya low=mid karne se infinite loop ho sakta hai.'),
        ],
      },
    ],
    algorithms: [
      {
        id: 'binary-search-iterative',
        name: L('Iterative binary search', 'इटरेटिव बाइनरी सर्च', 'Iterative Binary Search'),
        intuition: L(
          'Use the middle comparison to prove one side impossible, and repeat only inside the remaining sorted interval.',
          'बीच की तुलना से एक तरफ़ को असंभव साबित करें और केवल बची हुई सॉर्टेड रेंज में दोहराएँ।',
          'Middle comparison se ek side impossible prove karo aur sirf bachi sorted range mein repeat karo.',
        ),
        steps: [
          L('Set low to the first index and high to the last index.', 'low को पहले index और high को आख़िरी index पर रखें।', 'low ko first index aur high ko last index par rakho.'),
          L('While low is at most high, compute the middle index without adding low and high directly.', 'जब तक low, high से छोटा या बराबर हो, मध्य index निकालें; low और high को सीधे जोड़ने से बचें।', 'Jab tak low, high se chhota ya equal ho, middle index nikalo; low aur high ko seedha add mat karo.'),
          L('Return mid if its value equals the target; otherwise move the bound past mid toward the only possible half.', 'मान लक्ष्य के बराबर हो तो mid लौटाएँ; नहीं तो सीमा को mid के पार संभावित आधे की ओर ले जाएँ।', 'Value target ke barabar ho to mid return karo; warna bound ko mid ke paar possible half ki taraf le jao.'),
          L('If the interval becomes empty, return -1 to report absence.', 'रेंज खाली हो जाए तो मान न मिलने के लिए -1 लौटाएँ।', 'Range empty ho jaaye to value nahi mili, isliye -1 return karo.'),
        ],
        pseudocode: `low ← 0
high ← length(values) - 1
while low ≤ high:
    mid ← low + floor((high - low) / 2)
    if values[mid] = target:
        return mid
    if values[mid] < target:
        low ← mid + 1
    else:
        high ← mid - 1
return -1`,
        javaImplementation: `static int binarySearch(int[] values, int target) {
    int low = 0;
    int high = values.length - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (values[mid] == target) return mid;
        if (values[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
        timeComplexity: 'O(log n)',
        spaceComplexity: 'O(1)',
        walkthrough: L(
          'Search for 12 in [2, 5, 8, 12, 16]. mid=2 has 8, so keep indices 3..4. Next mid=3 has 12; return index 3.',
          '[2, 5, 8, 12, 16] में 12 खोजें। mid=2 पर 8 है, इसलिए index 3..4 रखें। अगला mid=3 पर 12 मिलता है; index 3 लौटाएँ।',
          '[2, 5, 8, 12, 16] mein 12 search karo. mid=2 par 8 hai, toh index 3..4 rakho. Agla mid=3 par 12 milta hai; index 3 return karo.',
        ),
      },
    ],
    questions: [
      {
        id: 'binary-search-q1',
        difficulty: 'easy',
        title: L('Find a target in a sorted array', 'सॉर्टेड ऐरे में लक्ष्य खोजें', 'Sorted array mein target dhoondho'),
        statement: L(
          'Given an ascending sorted integer array and a target, return any index containing the target, or -1 if it is absent.',
          'आरोही क्रम में सॉर्ट किए integer array और लक्ष्य के लिए, लक्ष्य का कोई index लौटाएँ; न मिले तो -1 लौटाएँ।',
          'Ascending sorted integer array aur target diya hai. Target ka koi index return karo, nahi mile toh -1.',
        ),
        examples: [{ input: 'values = [-3, 0, 4, 9, 12], target = 9', output: '3', explanation: L('The target is at index 3 using zero-based indexing.', 'शून्य-आधारित index में लक्ष्य index 3 पर है।', 'Zero-based indexing mein target index 3 par hai.') }],
        constraints: [
          L('1 ≤ values.length ≤ 100,000.', '1 ≤ values.length ≤ 100,000।', '1 ≤ values.length ≤ 100,000.'),
          L('Values are sorted in non-decreasing order; values and target fit in a 32-bit signed integer.', 'मान non-decreasing क्रम में हैं; सभी मान और लक्ष्य 32-bit signed integer में आते हैं।', 'Values non-decreasing order mein hain; values aur target 32-bit signed integer mein fit hote hain.'),
        ],
        relatedAlgorithmId: 'binary-search-iterative',
        externalUrl: 'https://leetcode.com/problems/binary-search/',
      },
      {
        id: 'binary-search-q2',
        difficulty: 'medium',
        title: L('Find the insertion position', 'डालने की सही जगह खोजें', 'Insert karne ki position dhoondho'),
        statement: L(
          'Given a sorted array of distinct integers, return the index where target is found or the position where it should be inserted to keep the array sorted.',
          'अलग-अलग integer की sorted array दी है। लक्ष्य मिले तो उसका index लौटाएँ, वरना वह position लौटाएँ जहाँ डालने पर क्रम बना रहे।',
          'Distinct integers ki sorted array di hai. Target mile toh index do, warna woh position do jahan insert karne se order bana rahe.',
        ),
        examples: [{ input: 'values = [1, 3, 5, 6], target = 2', output: '1', explanation: L('Insert 2 before 3, at index 1.', '2 को 3 से पहले, index 1 पर डालें।', '2 ko 3 se pehle, index 1 par insert karo.') }],
        constraints: [
          L('0 ≤ values.length ≤ 100,000.', '0 ≤ values.length ≤ 100,000।', '0 ≤ values.length ≤ 100,000.'),
          L('Values are strictly increasing and target is a 32-bit signed integer.', 'मान सख़्ती से बढ़ते क्रम में हैं और लक्ष्य 32-bit signed integer है।', 'Values strictly increasing hain aur target 32-bit signed integer hai.'),
        ],
        relatedAlgorithmId: 'binary-search-iterative',
        externalUrl: 'https://leetcode.com/problems/search-insert-position/',
      },
    ],
  },
  {
    id: 'linear-search',
    categoryId: 'searching-sorting',
    difficulty: 'beginner',
    estimatedMinutes: 30,
    name: L('Linear Search', 'लीनियर सर्च', 'Linear Search'),
    description: L(
      'Check values one by one until the target is found or the collection ends.',
      'मानों को एक-एक करके जाँचें, जब तक लक्ष्य मिले या सूची समाप्त हो जाए।',
      'Values ko ek-ek karke check karo jab tak target mil jaaye ya list khatam ho jaaye.',
    ),
    prerequisites: ['arrays'],
    introduction: {
      definition: L(
        'Linear search scans a collection from the beginning and compares each item with the target.',
        'लीनियर सर्च सूची की शुरुआत से हर item को लक्ष्य से मिलाकर देखती है।',
        'Linear search collection ki shuruaat se har item ko target se compare karti hai.',
      ),
      whyUse: L(
        'It works without sorting, is easy to implement, and is often the right choice for small or one-off searches.',
        'इसे sorting की ज़रूरत नहीं होती, लिखना सरल है, और छोटी सूची या एक बार की खोज के लिए यह अच्छा विकल्प है।',
        'Iske liye sorting zaroori nahi, likhna simple hai, aur chhoti list ya one-time search mein yeh sahi choice ho sakti hai.',
      ),
      applications: [
        L('Checking a short unsorted list such as recent items or a small set of flags.', 'recent items या flags की छोटी unsorted सूची जाँचना।', 'Recent items ya flags ki chhoti unsorted list check karna.'),
        L('Finding the first matching record when the data has no useful index.', 'जब data का उपयोगी index न हो तब पहला matching record खोजना।', 'Jab data ka useful index na ho tab pehla matching record dhoondhna.'),
      ],
    },
    concepts: [
      {
        id: 'linear-search-sequential-scan',
        title: L('Sequential scan', 'क्रम से जाँच', 'Sequence mein scan'),
        explanation: L(
          'At each position, compare the current value with the target. Stop as soon as they match; if the loop ends, no match exists.',
          'हर position पर मौजूदा मान की लक्ष्य से तुलना करें। मिलते ही रुकें; loop पूरा हो जाए तो कोई match नहीं है।',
          'Har position par current value ko target se compare karo. Match milte hi ruk jao; loop khatam ho toh match nahi hai.',
        ),
        example: L(
          'For [6, 2, 9, 4] and target 9, compare 6, then 2, then 9; return index 2 after three checks.',
          '[6, 2, 9, 4] में लक्ष्य 9 के लिए 6, फिर 2, फिर 9 जाँचें; तीन checks के बाद index 2 लौटाएँ।',
          '[6, 2, 9, 4] mein target 9 ke liye 6, phir 2, phir 9 check karo; teen checks ke baad index 2 return karo.',
        ),
        visual: L(
          '[6, 2, 9, 4]\n ✓  ✓  ✓  stop at target',
          '[6, 2, 9, 4]\n ✓  ✓  ✓  लक्ष्य पर रुकें',
          '[6, 2, 9, 4]\n ✓  ✓  ✓  target par stop',
        ),
        commonMistakes: [
          L('Returning a one-based position when the API expects a zero-based array index.', 'जब API zero-based index माँगे तब one-based position लौटाना।', 'Jab API zero-based index maange tab one-based position return karna.'),
          L('Returning index 0 for an empty list or a missing value instead of a clear not-found result.', 'खाली सूची या missing मान के लिए स्पष्ट not-found result की जगह index 0 लौटाना।', 'Empty list ya missing value ke liye clear not-found result ke bajay index 0 return karna.'),
        ],
      },
      {
        id: 'linear-search-best-worst',
        title: L('Best and worst cases', 'सबसे अच्छे और बुरे मामले', 'Best aur worst cases'),
        explanation: L(
          'If the first item matches, only one comparison is needed. If the target is last or absent, the algorithm may inspect all n items.',
          'पहला item मिल जाए तो एक तुलना काफ़ी है। लक्ष्य आख़िर में हो या न हो, algorithm को सभी n items देखने पड़ सकते हैं।',
          'Pehla item match ho toh ek comparison chahiye. Target last mein ho ya absent ho, algorithm ko sab n items dekhne pad sakte hain.',
        ),
        example: L(
          'With 100 values, a first-item hit takes one comparison; a miss takes 100 comparisons.',
          '100 मानों में पहला item मिलने पर एक comparison; लक्ष्य न मिलने पर 100 comparisons लगते हैं।',
          '100 values mein first item milne par ek comparison; target absent ho toh 100 comparisons lagte hain.',
        ),
        commonMistakes: [
          L('Describing the worst-case time as constant because one input may match immediately.', 'एक input तुरंत मिल सकता है, इसलिए worst-case time को constant बताना।', 'Ek input jaldi mil sakta hai isliye worst-case time ko constant bolna.'),
          L('Sorting only to use linear search when the sort cost is not needed for later queries.', 'जब बाद की queries के लिए sorting की ज़रूरत न हो तब सिर्फ़ linear search के लिए sort करना।', 'Jab future queries ko sorted data na chahiye ho tab sirf linear search ke liye sort karna.'),
        ],
      },
    ],
    algorithms: [
      {
        id: 'linear-search-scan',
        name: L('Scan from left to right', 'बाएँ से दाएँ स्कैन', 'Left se right scan'),
        intuition: L(
          'No order is assumed, so no region can be safely skipped. Inspect each candidate once and stop at the first match.',
          'कोई क्रम मानकर नहीं चलते, इसलिए किसी हिस्से को सुरक्षित रूप से छोड़ नहीं सकते। हर उम्मीदवार को एक बार देखें और पहले match पर रुकें।',
          'Data ka order assume nahi karte, isliye koi section safely skip nahi hota. Har candidate ek baar check karo aur first match par ruk jao.',
        ),
        steps: [
          L('Start at index 0.', 'index 0 से शुरू करें।', 'Index 0 se shuru karo.'),
          L('Compare the current value with the target.', 'मौजूदा मान की लक्ष्य से तुलना करें।', 'Current value ko target se compare karo.'),
          L('If they match, return the current index; otherwise advance by one.', 'मिलने पर मौजूदा index लौटाएँ; नहीं तो एक आगे बढ़ें।', 'Match ho toh current index return karo; warna ek aage badho.'),
          L('Return -1 after every value has been checked.', 'सभी मान जाँचने के बाद -1 लौटाएँ।', 'Saari values check karne ke baad -1 return karo.'),
        ],
        pseudocode: `for index from 0 to length(values) - 1:
    if values[index] = target:
        return index
return -1`,
        javaImplementation: `static int linearSearch(int[] values, int target) {
    for (int index = 0; index < values.length; index++) {
        if (values[index] == target) return index;
    }
    return -1;
}`,
        timeComplexity: 'O(n) worst case, O(1) best case',
        spaceComplexity: 'O(1)',
        walkthrough: L(
          'For [6, 2, 9, 4] and target 9, index 0 has 6 and index 1 has 2, so continue. Index 2 has 9; return 2.',
          '[6, 2, 9, 4] में लक्ष्य 9 के लिए index 0 पर 6 और index 1 पर 2 है, इसलिए आगे बढ़ें। index 2 पर 9 मिलता है; 2 लौटाएँ।',
          '[6, 2, 9, 4] mein target 9 ke liye index 0 par 6 aur index 1 par 2 hai, toh aage jao. Index 2 par 9 milta hai; 2 return karo.',
        ),
      },
    ],
    questions: [
      {
        id: 'linear-search-q1',
        difficulty: 'easy',
        title: L('Find the first matching value', 'पहला matching मान खोजें', 'Pehla matching value dhoondho'),
        statement: L(
          'Given an integer array and a target, return the index of its first occurrence or -1 when it is absent.',
          'integer array और लक्ष्य के लिए, लक्ष्य के पहले occurrence का index लौटाएँ; न मिलने पर -1 लौटाएँ।',
          'Integer array aur target diya hai. Target ke first occurrence ka index return karo; absent ho toh -1.',
        ),
        examples: [{ input: 'values = [8, 3, 8, 1], target = 8', output: '0', explanation: L('The first 8 appears at index 0.', 'पहला 8 index 0 पर है।', 'Pehla 8 index 0 par hai.') }],
        constraints: [
          L('0 ≤ values.length ≤ 100,000.', '0 ≤ values.length ≤ 100,000।', '0 ≤ values.length ≤ 100,000.'),
          L('-1,000,000,000 ≤ values[i], target ≤ 1,000,000,000.', '-1,000,000,000 ≤ values[i], target ≤ 1,000,000,000।', '-1,000,000,000 ≤ values[i], target ≤ 1,000,000,000.'),
        ],
        relatedAlgorithmId: 'linear-search-scan',
        externalUrl: 'https://www.geeksforgeeks.org/dsa/linear-search/',
      },
      {
        id: 'linear-search-q2',
        difficulty: 'easy',
        title: L('Find a name in an unsorted list', 'unsorted सूची में नाम खोजें', 'Unsorted list mein naam dhoondho'),
        statement: L(
          'Given an unsorted list of names and a name to find, return the zero-based position of the first exact match, or -1 when no name matches.',
          'नामों की unsorted सूची और खोजने के नाम के लिए, पहले exact match का zero-based स्थान लौटाएँ; match न हो तो -1।',
          'Unsorted names ki list aur ek name diya hai. First exact match ki zero-based position do; match na ho toh -1.',
        ),
        examples: [{ input: 'names = ["Mira", "Dev", "Asha"], target = "Dev"', output: '1', explanation: L('The first exact match is at index 1.', 'पहला exact match index 1 पर है।', 'Pehla exact match index 1 par hai.') }],
        constraints: [
          L('0 ≤ names.length ≤ 10,000.', '0 ≤ names.length ≤ 10,000।', '0 ≤ names.length ≤ 10,000.'),
          L('Each name contains 1 to 40 characters; compare names exactly and case-sensitively.', 'हर नाम में 1 से 40 characters हैं; तुलना exact और case-sensitive करें।', 'Har name mein 1 se 40 characters hain; exact aur case-sensitive compare karo.'),
        ],
        relatedAlgorithmId: 'linear-search-scan',
      },
    ],
  },
]
