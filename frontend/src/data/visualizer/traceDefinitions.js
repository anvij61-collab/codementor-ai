import { L } from '../dsa/text.js'

function makeState(input, overrides = {}) {
  const state = {
    lineNumber: 0,
    variables: {},
    array: [...input.values],
    auxiliaryArray: null,
    pointers: [],
    activeIndices: [],
    swappedIndices: [],
    comparison: null,
    result: null,
    explanation: overrides.explanation || L('Ready to start.', 'शुरू करने के लिए तैयार।', 'Shuru karne ke liye ready.'),
    completed: false,
    ...overrides,
  }

  return {
    ...state,
    variables: { ...(state.variables || {}) },
    array: [...(state.array ?? input.values)],
    auxiliaryArray: state.auxiliaryArray == null ? null : [...state.auxiliaryArray],
    pointers: (state.pointers || []).map((pointer) => ({ ...pointer })),
    activeIndices: [...(state.activeIndices || [])],
    swappedIndices: [...(state.swappedIndices || [])],
    comparison: state.comparison
      ? { ...state.comparison, indices: [...state.comparison.indices] }
      : null,
    result: Array.isArray(state.result) ? [...state.result] : state.result ?? null,
  }
}

const ready = L(
  'The input is ready. Start the trace to follow each operation.',
  'इनपुट तैयार है। हर ऑपरेशन देखने के लिए ट्रेस शुरू करें।',
  'Input ready hai. Har operation dekhne ke liye trace start karo.',
)

const definitions = [
  {
    id: 'linear-search',
    topicId: 'linear-search',
    inputKind: 'target',
    requiresSorted: false,
    name: L('Linear Search', 'लिनियर सर्च', 'Linear Search'),
    description: L(
      'Check values from left to right and stop at the first match.',
      'बाएँ से दाएँ मान जाँचें और पहला मेल मिलने पर रुकें।',
      'Values ko left se right check karo aur first match par ruko.',
    ),
    defaultInput: { values: [6, 2, 9, 4], target: 9 },
    pseudocode: `for index from 0 to length(values) - 1:
    if values[index] == target:
        return index
return -1`,
    javaImplementation: `static int linearSearch(int[] values, int target) {
    for (int index = 0; index < values.length; index++) {
        if (values[index] == target) return index;
    }
    return -1;
}`,
    createSteps(input) {
      const states = [makeState(input, { explanation: ready, variables: { target: input.target } })]

      for (let index = 0; index < input.values.length; index++) {
        const found = input.values[index] === input.target
        states.push(
          makeState(input, {
            lineNumber: 2,
            variables: { index, target: input.target, currentValue: input.values[index] },
            pointers: [{ name: 'index', index, row: 'values' }],
            activeIndices: [index],
            comparison: {
              indices: [index],
              expression: `${input.values[index]} == ${input.target}`,
              result: found,
            },
            explanation: found
              ? L(
                  `At index ${index}, the value ${input.values[index]} matches the target.`,
                  `इंडेक्स ${index} पर मान ${input.values[index]} लक्ष्य से मेल खाता है।`,
                  `Index ${index} par value ${input.values[index]} target se match karti hai.`,
                )
              : L(
                  `At index ${index}, ${input.values[index]} is not the target, so continue.`,
                  `इंडेक्स ${index} पर ${input.values[index]} लक्ष्य नहीं है, इसलिए आगे बढ़ें।`,
                  `Index ${index} par ${input.values[index]} target nahi hai, isliye aage badho.`,
                ),
          }),
        )

        if (found) {
          states.push(
            makeState(input, {
              lineNumber: 3,
              variables: { index, target: input.target, result: index },
              pointers: [{ name: 'index', index, row: 'values' }],
              activeIndices: [index],
              result: index,
              completed: true,
              explanation: L(
                `Return index ${index}; the first matching value has been found.`,
                `इंडेक्स ${index} लौटाएँ; पहला मेल मिलता मान मिल गया है।`,
                `Index ${index} return karo; first matching value mil gaya hai.`,
              ),
            }),
          )
          return states
        }
      }

      states.push(
        makeState(input, {
          lineNumber: 4,
          variables: { index: input.values.length, target: input.target, result: -1 },
          result: -1,
          completed: true,
          explanation: L(
            'Every value was checked. Return -1 because the target is absent.',
            'सभी मान जाँचे गए। लक्ष्य मौजूद नहीं है, इसलिए -1 लौटाएँ।',
            'Saari values check ho gayi. Target nahi mila, isliye -1 return karo.',
          ),
        }),
      )
      return states
    },
  },
  {
    id: 'binary-search',
    topicId: 'binary-search',
    inputKind: 'target',
    requiresSorted: true,
    name: L('Binary Search', 'बाइनरी सर्च', 'Binary Search'),
    description: L(
      'Search a sorted array by repeatedly discarding the half that cannot contain the target.',
      'सॉर्ट किए ऐरे में हर बार उस आधे हिस्से को हटाएँ जिसमें लक्ष्य नहीं हो सकता।',
      'Sorted array mein har baar us half ko hatao jahan target nahi ho sakta.',
    ),
    defaultInput: { values: [2, 5, 8, 12, 16], target: 12 },
    pseudocode: `low = 0
high = length(values) - 1
while low <= high:
    mid = low + floor((high - low) / 2)
    if values[mid] == target:
        return mid
    if values[mid] < target:
        low = mid + 1
    else:
        high = mid - 1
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
    createSteps(input) {
      let low = 0
      let high = input.values.length - 1
      const states = [
        makeState(input, {
          explanation: ready,
          variables: { low, high, target: input.target },
          pointers: [
            { name: 'low', index: low, row: 'values' },
            { name: 'high', index: high, row: 'values' },
          ],
        }),
      ]

      while (true) {
        const hasCandidates = low <= high
        states.push(
          makeState(input, {
            lineNumber: 3,
            variables: { low, high, target: input.target },
            pointers: [
              { name: 'low', index: low, row: 'values' },
              { name: 'high', index: high, row: 'values' },
            ],
            comparison: { indices: [], expression: `${low} <= ${high}`, result: hasCandidates },
            explanation: hasCandidates
              ? L(
                  'The candidate interval is not empty, so inspect its middle.',
                  'संभावित मानों की रेंज खाली नहीं है, इसलिए बीच का मान देखें।',
                  'Candidate range empty nahi hai, isliye middle value check karo.',
                )
              : L(
                  'The interval is empty. The target is not in this array.',
                  'रेंज खाली है। लक्ष्य इस ऐरे में मौजूद नहीं है।',
                  'Range empty hai. Target is array mein nahi hai.',
                ),
          }),
        )

        if (!hasCandidates) break

        const mid = low + Math.floor((high - low) / 2)
        const value = input.values[mid]
        states.push(
          makeState(input, {
            lineNumber: 4,
            variables: { low, high, mid, target: input.target, middleValue: value },
            pointers: [
              { name: 'low', index: low, row: 'values' },
              { name: 'mid', index: mid, row: 'values' },
              { name: 'high', index: high, row: 'values' },
            ],
            activeIndices: [mid],
            explanation: L(
              `The middle index is ${mid}, containing ${value}.`,
              `बीच का इंडेक्स ${mid} है और वहाँ ${value} है।`,
              `Middle index ${mid} hai, jahan ${value} hai.`,
            ),
          }),
        )

        const found = value === input.target
        states.push(
          makeState(input, {
            lineNumber: 5,
            variables: { low, high, mid, target: input.target, middleValue: value },
            pointers: [
              { name: 'low', index: low, row: 'values' },
              { name: 'mid', index: mid, row: 'values' },
              { name: 'high', index: high, row: 'values' },
            ],
            activeIndices: [mid],
            comparison: { indices: [mid], expression: `${value} == ${input.target}`, result: found },
            explanation: found
              ? L('The middle value matches the target.', 'बीच का मान लक्ष्य से मेल खाता है।', 'Middle value target se match karti hai.')
              : L('The middle value is not the target; compare its size next.', 'बीच का मान लक्ष्य नहीं है; अब उसके आकार की तुलना करें।', 'Middle value target nahi hai; ab uski size compare karo.'),
          }),
        )

        if (found) {
          states.push(
            makeState(input, {
              lineNumber: 6,
              variables: { low, high, mid, target: input.target, result: mid },
              pointers: [
                { name: 'low', index: low, row: 'values' },
                { name: 'mid', index: mid, row: 'values' },
                { name: 'high', index: high, row: 'values' },
              ],
              activeIndices: [mid],
              result: mid,
              completed: true,
              explanation: L(
                `Return index ${mid}; the target was found.`,
                `इंडेक्स ${mid} लौटाएँ; लक्ष्य मिल गया है।`,
                `Index ${mid} return karo; target mil gaya hai.`,
              ),
            }),
          )
          return states
        }

        const moveLow = value < input.target
        states.push(
          makeState(input, {
            lineNumber: 7,
            variables: { low, high, mid, target: input.target, middleValue: value },
            pointers: [
              { name: 'low', index: low, row: 'values' },
              { name: 'mid', index: mid, row: 'values' },
              { name: 'high', index: high, row: 'values' },
            ],
            activeIndices: [mid],
            comparison: { indices: [mid], expression: `${value} < ${input.target}`, result: moveLow },
            explanation: moveLow
              ? L('The middle value is smaller, so discard it and everything before it.', 'बीच का मान छोटा है, इसलिए उसे और उससे पहले के सभी मान हटाएँ।', 'Middle value chhoti hai, isliye ise aur isse pehle sab values hatao.')
              : L('The middle value is larger, so discard it and everything after it.', 'बीच का मान बड़ा है, इसलिए उसे और उसके बाद के सभी मान हटाएँ।', 'Middle value badi hai, isliye ise aur iske baad sab values hatao.'),
          }),
        )

        if (moveLow) {
          low = mid + 1
          states.push(
            makeState(input, {
              lineNumber: 8,
              variables: { low, high, mid, target: input.target },
              pointers: [
                { name: 'low', index: low, row: 'values' },
                { name: 'high', index: high, row: 'values' },
              ],
              explanation: L(`Move low to ${low}.`, `low को ${low} पर ले जाएँ।`, `Low ko ${low} par move karo.`),
            }),
          )
        } else {
          high = mid - 1
          states.push(
            makeState(input, {
              lineNumber: 10,
              variables: { low, high, mid, target: input.target },
              pointers: [
                { name: 'low', index: low, row: 'values' },
                { name: 'high', index: high, row: 'values' },
              ],
              explanation: L(`Move high to ${high}.`, `high को ${high} पर ले जाएँ।`, `High ko ${high} par move karo.`),
            }),
          )
        }
      }

      states.push(
        makeState(input, {
          lineNumber: 11,
          variables: { low, high, target: input.target, result: -1 },
          result: -1,
          completed: true,
          explanation: L(
            'No candidates remain. Return -1 because the target is absent.',
            'कोई संभावित मान नहीं बचा। लक्ष्य मौजूद नहीं है, इसलिए -1 लौटाएँ।',
            'Koi candidate nahi bacha. Target absent hai, isliye -1 return karo.',
          ),
        }),
      )
      return states
    },
  },
  {
    id: 'two-pointer-two-sum',
    topicId: 'two-pointers',
    inputKind: 'target',
    requiresSorted: true,
    name: L('Two Sum with Two Pointers', 'दो पॉइंटर से Two Sum', 'Two Pointers se Two Sum'),
    description: L(
      'Find two values in a sorted array by moving the left or right pointer based on their sum.',
      'सॉर्ट किए ऐरे में योग के अनुसार बायाँ या दायाँ पॉइंटर चलाकर दो मान खोजें।',
      'Sorted array mein sum ke hisaab se left ya right pointer move karke do values dhundo.',
    ),
    defaultInput: { values: [1, 2, 4, 6], target: 8 },
    pseudocode: `left = 0
right = length(values) - 1
while left < right:
    currentSum = values[left] + values[right]
    if currentSum == target:
        return [left, right]
    if currentSum < target:
        left = left + 1
    else:
        right = right - 1
return no pair`,
    javaImplementation: `static int[] twoSumSorted(int[] values, int target) {
    int left = 0;
    int right = values.length - 1;
    while (left < right) {
        long sum = (long) values[left] + values[right];
        if (sum == target) return new int[] { left, right };
        if (sum < target) left++;
        else right--;
    }
    return new int[0];
}`,
    createSteps(input) {
      let left = 0
      let right = input.values.length - 1
      const pointers = () => [
        { name: 'left', index: left, row: 'values' },
        { name: 'right', index: right, row: 'values' },
      ]
      const states = [
        makeState(input, {
          explanation: ready,
          variables: { left, right, target: input.target },
          pointers: pointers(),
        }),
      ]

      while (true) {
        const hasPair = left < right
        states.push(
          makeState(input, {
            lineNumber: 3,
            variables: { left, right, target: input.target },
            pointers: pointers(),
            comparison: { indices: [], expression: `${left} < ${right}`, result: hasPair },
            explanation: hasPair
              ? L('At least two candidates remain; calculate their sum.', 'कम से कम दो उम्मीदवार बचे हैं; उनका योग निकालें।', 'Kam se kam do candidates bache hain; unka sum nikalo.')
              : L('The pointers met or crossed, so no pair remains.', 'पॉइंटर मिल गए या पार हो गए, इसलिए कोई जोड़ा नहीं बचा।', 'Pointers meet ya cross ho gaye, ab koi pair nahi bacha.'),
          }),
        )

        if (!hasPair) break

        const sum = input.values[left] + input.values[right]
        states.push(
          makeState(input, {
            lineNumber: 4,
            variables: { left, right, target: input.target, currentSum: sum },
            pointers: pointers(),
            activeIndices: [left, right],
            explanation: L(
              `${input.values[left]} + ${input.values[right]} = ${sum}.`,
              `${input.values[left]} + ${input.values[right]} = ${sum}।`,
              `${input.values[left]} + ${input.values[right]} = ${sum}.`,
            ),
          }),
        )

        const found = sum === input.target
        states.push(
          makeState(input, {
            lineNumber: 5,
            variables: { left, right, target: input.target, currentSum: sum },
            pointers: pointers(),
            activeIndices: [left, right],
            comparison: { indices: [left, right], expression: `${sum} == ${input.target}`, result: found },
            explanation: found
              ? L('The sum equals the target.', 'योग लक्ष्य के बराबर है।', 'Sum target ke barabar hai.')
              : L('The sum is not the target. Decide which pointer can move.', 'योग लक्ष्य नहीं है। तय करें कि कौन सा पॉइंटर चलेगा।', 'Sum target nahi hai. Decide karo kaunsa pointer move karega.'),
          }),
        )

        if (found) {
          states.push(
            makeState(input, {
              lineNumber: 6,
              variables: { left, right, target: input.target, currentSum: sum, result: `[${left}, ${right}]` },
              pointers: pointers(),
              activeIndices: [left, right],
              result: [left, right],
              completed: true,
              explanation: L(
                `Return indices ${left} and ${right}.`,
                `इंडेक्स ${left} और ${right} लौटाएँ।`,
                `Indices ${left} aur ${right} return karo.`,
              ),
            }),
          )
          return states
        }

        const moveLeft = sum < input.target
        states.push(
          makeState(input, {
            lineNumber: 6,
            variables: { left, right, target: input.target, currentSum: sum },
            pointers: pointers(),
            activeIndices: [left, right],
            comparison: { indices: [left, right], expression: `${sum} < ${input.target}`, result: moveLeft },
            explanation: moveLeft
              ? L('The sum is too small; move left rightward to increase it.', 'योग छोटा है; इसे बढ़ाने के लिए left को दाएँ चलाएँ।', 'Sum chhota hai; ise badhane ke liye left ko right move karo.')
              : L('The sum is too large; move right leftward to decrease it.', 'योग बड़ा है; इसे घटाने के लिए right को बाएँ चलाएँ।', 'Sum bada hai; ise kam karne ke liye right ko left move karo.'),
          }),
        )

        if (moveLeft) left++
        else right--
        states.push(
          makeState(input, {
            lineNumber: moveLeft ? 7 : 8,
            variables: { left, right, target: input.target },
            pointers: pointers(),
            explanation: moveLeft
              ? L(`Move left to index ${left}.`, `left को इंडेक्स ${left} पर ले जाएँ।`, `Left ko index ${left} par move karo.`)
              : L(`Move right to index ${right}.`, `right को इंडेक्स ${right} पर ले जाएँ।`, `Right ko index ${right} par move karo.`),
          }),
        )
      }

      states.push(
        makeState(input, {
          lineNumber: 9,
          variables: { left, right, target: input.target, result: 'No pair' },
          result: [],
          completed: true,
          explanation: L('The pointers crossed without finding a pair.', 'जोड़ा मिले बिना पॉइंटर पार हो गए।', 'Pair mile bina pointers cross ho gaye.'),
        }),
      )
      return states
    },
  },
  {
    id: 'sliding-window-max-sum',
    topicId: 'sliding-window',
    inputKind: 'window',
    requiresSorted: false,
    name: L('Sliding Window: Maximum Sum of Size K', 'स्लाइडिंग विंडो: आकार K का अधिकतम योग', 'Sliding Window: Size K ka maximum sum'),
    description: L(
      'Track a fixed-size window by adding the incoming value and removing the outgoing value.',
      'अंदर आने वाला मान जोड़कर और बाहर जाने वाला मान घटाकर स्थिर आकार की विंडो का योग रखें।',
      'Incoming value add aur outgoing value subtract karke fixed-size window ka sum track karo.',
    ),
    defaultInput: { values: [2, 1, 5, 1, 3, 2], k: 3 },
    pseudocode: `if k <= 0 or k > length(values):
    return no window
windowSum = 0
for index from 0 to k - 1:
    windowSum = windowSum + values[index]
bestSum = windowSum
for right from k to length(values) - 1:
    windowSum = windowSum + values[right] - values[right - k]
    bestSum = max(bestSum, windowSum)
return bestSum`,
    javaImplementation: `import java.util.OptionalLong;

static OptionalLong maxWindowSum(int[] values, int k) {
    if (values.length == 0) return OptionalLong.empty();
    if (k <= 0 || k > values.length) {
        throw new IllegalArgumentException("k must fit the array");
    }
    long windowSum = 0;
    for (int i = 0; i < k; i++) windowSum += values[i];
    long bestSum = windowSum;
    for (int right = k; right < values.length; right++) {
        windowSum += (long) values[right] - values[right - k];
        bestSum = Math.max(bestSum, windowSum);
    }
    return OptionalLong.of(bestSum);
}`,
    createSteps(input) {
      const states = [
        makeState(input, {
          explanation: ready,
          variables: { k: input.k, windowSum: 0, bestSum: null },
        }),
      ]

      if (input.values.length === 0) {
        states.push(
          makeState(input, {
            lineNumber: 2,
            variables: { k: input.k, result: null },
            completed: true,
            explanation: L(
              'The array is empty, so no size-k window exists.',
              'ऐरे खाली है, इसलिए आकार K की कोई विंडो नहीं है।',
              'Array empty hai, isliye size K ki window nahi hai.',
            ),
          }),
        )
        return states
      }

      let windowSum = 0
      for (let index = 0; index < input.k; index++) {
        windowSum += input.values[index]
        states.push(
          makeState(input, {
            lineNumber: 5,
            variables: { k: input.k, index, windowSum, bestSum: null },
            pointers: [
              { name: 'start', index: 0, row: 'values' },
              { name: 'end', index, row: 'values' },
              { name: 'index', index, row: 'values' },
            ],
            activeIndices: Array.from({ length: index + 1 }, (_, item) => item),
            explanation: L(
              `Add ${input.values[index]} to the first window. Its running sum is ${windowSum}.`,
              `पहली विंडो में ${input.values[index]} जोड़ें। उसका चलता योग ${windowSum} है।`,
              `First window mein ${input.values[index]} add karo. Running sum ${windowSum} hai.`,
            ),
          }),
        )
      }

      let bestSum = windowSum
      let bestStart = 0
      states.push(
        makeState(input, {
          lineNumber: 6,
          variables: { k: input.k, windowSum, bestSum, bestStart },
          pointers: [
            { name: 'start', index: 0, row: 'values' },
            { name: 'end', index: input.k - 1, row: 'values' },
          ],
          activeIndices: Array.from({ length: input.k }, (_, index) => index),
          explanation: L(
            `The first window sum, ${windowSum}, is the best seen so far.`,
            `पहली विंडो का योग ${windowSum} अब तक का सबसे अच्छा है।`,
            `First window ka sum ${windowSum} ab tak ka best hai.`,
          ),
        }),
      )

      for (let right = input.k; right < input.values.length; right++) {
        const outgoingIndex = right - input.k
        const outgoing = input.values[outgoingIndex]
        const incoming = input.values[right]
        windowSum += incoming - outgoing
        const start = right - input.k + 1
        states.push(
          makeState(input, {
            lineNumber: 8,
            variables: { k: input.k, right, outgoing, incoming, windowSum, bestSum, bestStart },
            pointers: [
              { name: 'start', index: start, row: 'values' },
              { name: 'end', index: right, row: 'values' },
            ],
            activeIndices: Array.from({ length: input.k }, (_, index) => start + index),
            comparison: {
              indices: [outgoingIndex, right],
              expression: `${windowSum - incoming + outgoing} + ${incoming} - ${outgoing}`,
              result: windowSum,
            },
            explanation: L(
              `Slide the window: add ${incoming} and remove ${outgoing}. The new sum is ${windowSum}.`,
              `विंडो सरकाएँ: ${incoming} जोड़ें और ${outgoing} हटाएँ। नया योग ${windowSum} है।`,
              `Window slide karo: ${incoming} add aur ${outgoing} remove karo. Naya sum ${windowSum} hai.`,
            ),
          }),
        )

        const previousBest = bestSum
        const isNewBest = windowSum > previousBest
        if (isNewBest) {
          bestSum = windowSum
          bestStart = start
        }
        states.push(
          makeState(input, {
            lineNumber: 9,
            variables: { k: input.k, right, windowSum, bestSum, bestStart },
            pointers: [
              { name: 'start', index: start, row: 'values' },
              { name: 'end', index: right, row: 'values' },
            ],
            activeIndices: Array.from({ length: input.k }, (_, index) => start + index),
            comparison: { indices: [], expression: `${windowSum} > ${previousBest}`, result: isNewBest },
            explanation: isNewBest
              ? L(`This is a new maximum; save sum ${bestSum}.`, `यह नया अधिकतम है; ${bestSum} योग रखें।`, `Yeh naya maximum hai; sum ${bestSum} save karo.`)
              : L('The best sum does not change.', 'सबसे अच्छा योग नहीं बदलता।', 'Best sum change nahi hota.'),
          }),
        )
      }

      states.push(
        makeState(input, {
          lineNumber: 10,
          variables: { k: input.k, bestSum, bestStart, bestEnd: bestStart + input.k - 1 },
          pointers: [
            { name: 'bestStart', index: bestStart, row: 'values' },
            { name: 'bestEnd', index: bestStart + input.k - 1, row: 'values' },
          ],
          activeIndices: Array.from({ length: input.k }, (_, index) => bestStart + index),
          result: { sum: bestSum, start: bestStart, end: bestStart + input.k - 1 },
          completed: true,
          explanation: L(
            `The maximum size-${input.k} window sum is ${bestSum}.`,
            `आकार ${input.k} की विंडो का अधिकतम योग ${bestSum} है।`,
            `Size ${input.k} window ka maximum sum ${bestSum} hai.`,
          ),
        }),
      )
      return states
    },
  },
  {
    id: 'prefix-sum',
    topicId: 'prefix-sum',
    inputKind: 'none',
    requiresSorted: false,
    name: L('Prefix Sum', 'प्रीफ़िक्स योग', 'Prefix Sum'),
    description: L(
      'Build cumulative totals so each position records the sum from the start.',
      'चलते कुल बनाएँ ताकि हर स्थान पर शुरुआत से लेकर वहाँ तक का योग हो।',
      'Cumulative totals banao, taaki har position par start se ab tak ka sum ho.',
    ),
    defaultInput: { values: [3, 1, 4, 2] },
    pseudocode: `prefix[0] = 0
runningSum = 0
for index from 0 to length(values) - 1:
    runningSum = runningSum + values[index]
    prefix[index + 1] = runningSum
return prefix`,
    javaImplementation: `static long[] prefixSums(int[] values) {
    long[] prefix = new long[values.length + 1];
    for (int i = 0; i < values.length; i++) {
        prefix[i + 1] = prefix[i] + values[i];
    }
    return prefix;
}`,
    createSteps(input) {
      let runningSum = 0
      const prefix = [0]
      const states = [
        makeState(input, {
          lineNumber: 1,
          auxiliaryArray: prefix,
          explanation: L(
            'Start the prefix array with 0. This represents the sum before the first value.',
            'प्रीफ़िक्स ऐरे 0 से शुरू करें। यह पहले मान से पहले का योग है।',
            'Prefix array ko 0 se start karo. Yeh first value se pehle ka sum hai.',
          ),
          variables: { runningSum },
        }),
      ]

      for (let index = 0; index < input.values.length; index++) {
        runningSum += input.values[index]
        states.push(
          makeState(input, {
            lineNumber: 4,
            auxiliaryArray: prefix,
            variables: { index, runningSum },
            pointers: [
              { name: 'read', index, row: 'values' },
              { name: 'sum', index, row: 'prefix' },
            ],
            activeIndices: [index],
            explanation: L(
              `Add ${input.values[index]} to the running sum, which becomes ${runningSum}.`,
              `${input.values[index]} को चलते योग में जोड़ें; अब योग ${runningSum} है।`,
              `${input.values[index]} ko running sum mein add karo; ab sum ${runningSum} hai.`,
            ),
          }),
        )
        prefix.push(runningSum)
        states.push(
          makeState(input, {
            lineNumber: 5,
            auxiliaryArray: prefix,
            variables: { index, runningSum, prefixIndex: index + 1 },
            pointers: [
              { name: 'read', index, row: 'values' },
              { name: 'write', index: index + 1, row: 'prefix' },
            ],
            activeIndices: [index],
            explanation: L(
              `Store ${runningSum} at prefix index ${index + 1}.`,
              `${runningSum} को प्रीफ़िक्स इंडेक्स ${index + 1} पर रखें।`,
              `${runningSum} ko prefix index ${index + 1} par store karo.`,
            ),
          }),
        )
      }

      states.push(
        makeState(input, {
          lineNumber: 6,
          auxiliaryArray: prefix,
          variables: { runningSum, result: `[${prefix.join(', ')}]` },
          result: prefix,
          completed: true,
          explanation: L(
            'The prefix array is complete. Subtract two prefix entries to get a range sum.',
            'प्रीफ़िक्स ऐरे पूरा है। रेंज का योग पाने के लिए दो प्रीफ़िक्स मान घटाएँ।',
            'Prefix array complete hai. Range sum paane ke liye do prefix values subtract karo.',
          ),
        }),
      )
      return states
    },
  },
  {
    id: 'reverse-array',
    topicId: 'arrays',
    inputKind: 'none',
    requiresSorted: false,
    name: L('Reverse an Array', 'ऐरे उलटा करें', 'Array reverse karo'),
    description: L(
      'Swap matching values at both ends, then move the pointers toward the center.',
      'दोनों सिरों के मान बदलें और फिर पॉइंटर को बीच की ओर ले जाएँ।',
      'Dono ends ke values swap karo, phir pointers ko center ki taraf le jao.',
    ),
    defaultInput: { values: [1, 2, 3, 4, 5] },
    pseudocode: `left = 0
right = length(values) - 1
while left < right:
    swap values[left] and values[right]
    left = left + 1
    right = right - 1
return values`,
    javaImplementation: `static void reverse(int[] values) {
    int left = 0;
    int right = values.length - 1;
    while (left < right) {
        int temporary = values[left];
        values[left] = values[right];
        values[right] = temporary;
        left++;
        right--;
    }
}`,
    createSteps(input) {
      const values = [...input.values]
      let left = 0
      let right = values.length - 1
      const pointers = () => [
        { name: 'left', index: left, row: 'values' },
        { name: 'right', index: right, row: 'values' },
      ]
      const states = [
        makeState(input, {
          array: values,
          variables: { left, right },
          pointers: pointers(),
          explanation: ready,
        }),
      ]

      while (true) {
        const shouldSwap = left < right
        states.push(
          makeState(input, {
            lineNumber: 3,
            array: values,
            variables: { left, right },
            pointers: pointers(),
            comparison: { indices: [left, right], expression: `${left} < ${right}`, result: shouldSwap },
            explanation: shouldSwap
              ? L('The pointers have not met; swap the values at both ends.', 'पॉइंटर अभी मिले नहीं हैं; दोनों सिरों के मान बदलें।', 'Pointers abhi mile nahi; dono ends ke values swap karo.')
              : L('The pointers met or crossed. The array is reversed.', 'पॉइंटर मिल गए या पार हो गए। ऐरे उलटा हो गया है।', 'Pointers meet ya cross ho gaye. Array reverse ho gaya hai.'),
          }),
        )
        if (!shouldSwap) break

        const leftValue = values[left]
        const rightValue = values[right]
        values[left] = rightValue
        values[right] = leftValue
        states.push(
          makeState(input, {
            lineNumber: 4,
            array: values,
            variables: { left, right, leftValue, rightValue },
            pointers: pointers(),
            activeIndices: [left, right],
            swappedIndices: [left, right],
            explanation: L(
              `Swap ${leftValue} at index ${left} with ${rightValue} at index ${right}.`,
              `इंडेक्स ${left} पर ${leftValue} को इंडेक्स ${right} पर ${rightValue} से बदलें।`,
              `Index ${left} par ${leftValue} ko index ${right} par ${rightValue} se swap karo.`,
            ),
          }),
        )

        left++
        right--
        states.push(
          makeState(input, {
            lineNumber: 5,
            array: values,
            variables: { left, right },
            pointers: pointers(),
            explanation: L(
              `Move both pointers inward to indices ${left} and ${right}.`,
              `दोनों पॉइंटर अंदर की ओर इंडेक्स ${left} और ${right} पर ले जाएँ।`,
              `Dono pointers ko andar indices ${left} aur ${right} par le jao.`,
            ),
          }),
        )
      }

      states.push(
        makeState(input, {
          lineNumber: 6,
          array: values,
          variables: { left, right, result: `[${values.join(', ')}]` },
          result: values,
          completed: true,
          explanation: L(
            'Return the array. Every pair of outer values has been swapped.',
            'ऐरे लौटाएँ। बाहर की हर जोड़ी के मान बदल दिए गए हैं।',
            'Array return karo. Bahar ke har pair ke values swap ho chuke hain.',
          ),
        }),
      )
      return states
    },
  },
]

export const VISUALIZER_ALGORITHMS = definitions
export const VISUALIZER_ALGORITHM_MAP = Object.fromEntries(definitions.map((definition) => [definition.id, definition]))
