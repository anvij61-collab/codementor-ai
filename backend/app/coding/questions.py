from typing import Any


def _case(case_id: str, label: str, input_text: str, expected_output: str) -> dict[str, str]:
    return {
        "id": case_id,
        "label": label,
        "input": input_text,
        "expected_output": expected_output,
    }


def _question(
    question_id: str,
    title: str,
    difficulty: str,
    topic_tags: list[str],
    statement: str,
    constraints: list[str],
    starter_code: str,
    public_test_cases: list[dict[str, str]],
    hidden_test_cases: list[dict[str, str]],
) -> dict[str, Any]:
    return {
        "id": question_id,
        "title": title,
        "difficulty": difficulty,
        "topic_tags": topic_tags,
        "statement": statement,
        "constraints": constraints,
        "starter_code": starter_code,
        "examples": [
            {"input": case["input"], "expected_output": case["expected_output"]}
            for case in public_test_cases
        ],
        "public_test_cases": public_test_cases,
        "hidden_test_cases": hidden_test_cases,
    }


QUESTIONS: dict[str, dict[str, Any]] = {
    "two-sum": _question(
        "two-sum",
        "Two Sum",
        "easy",
        ["Array", "Hash Map"],
        "Given an integer array and a target, return the indices of two distinct values that add up to the target. Exactly one solution exists. Input: n, n integers, then target. Output: the two zero-based indices in ascending order.",
        ["2 <= n <= 100,000.", "Each input value and target fits in a signed 32-bit integer."],
        """import java.util.*;

public class Main {
    static int[] solve(int[] values, int target) {
        // TODO: return the two matching indices.
        throw new UnsupportedOperationException("Implement solve");
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        int[] values = new int[n];
        for (int i = 0; i < n; i++) values[i] = scanner.nextInt();
        int target = scanner.nextInt();
        int[] answer = solve(values, target);
        if (answer == null || answer.length < 2) System.out.println("-1");
        else System.out.println(Math.min(answer[0], answer[1]) + " " + Math.max(answer[0], answer[1]));
    }
}""",
        [
            _case("sample-1", "Sample 1", "4\n2 7 11 15\n9\n", "0 1\n"),
            _case("sample-2", "Sample 2", "3\n3 2 4\n6\n", "1 2\n"),
        ],
        [
            _case("hidden-1", "Hidden test 1", "2\n3 3\n6\n", "0 1\n"),
            _case("hidden-2", "Hidden test 2", "5\n-4 8 1 6 10\n2\n", "0 3\n"),
        ],
    ),
    "best-time-to-buy-and-sell-stock": _question(
        "best-time-to-buy-and-sell-stock",
        "Best Time to Buy and Sell Stock",
        "easy",
        ["Array", "Greedy"],
        "Given daily stock prices, choose one day to buy and a later day to sell. Return the largest possible profit; return 0 when no profitable trade exists. Input: n followed by n prices.",
        ["1 <= n <= 100,000.", "0 <= price <= 100,000."],
        """import java.util.*;

public class Main {
    static int solve(int[] prices) {
        // TODO: return the maximum profit from one buy followed by one sell.
        throw new UnsupportedOperationException("Implement solve");
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        int[] prices = new int[n];
        for (int i = 0; i < n; i++) prices[i] = scanner.nextInt();
        System.out.println(solve(prices));
    }
}""",
        [
            _case("sample-1", "Sample 1", "6\n7 1 5 3 6 4\n", "5\n"),
            _case("sample-2", "Sample 2", "5\n7 6 4 3 1\n", "0\n"),
        ],
        [
            _case("hidden-1", "Hidden test 1", "1\n5\n", "0\n"),
            _case("hidden-2", "Hidden test 2", "5\n1 2 3 4 5\n", "4\n"),
        ],
    ),
    "maximum-subarray": _question(
        "maximum-subarray",
        "Maximum Subarray",
        "medium",
        ["Array", "Kadane's Algorithm"],
        "Given a non-empty integer array, find the largest sum of any contiguous, non-empty subarray. Input: n followed by n integers.",
        ["1 <= n <= 100,000.", "Each value is between -10,000 and 10,000."],
        """import java.util.*;

public class Main {
    static long solve(int[] values) {
        // TODO: return the maximum contiguous subarray sum.
        throw new UnsupportedOperationException("Implement solve");
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        int[] values = new int[n];
        for (int i = 0; i < n; i++) values[i] = scanner.nextInt();
        System.out.println(solve(values));
    }
}""",
        [
            _case("sample-1", "Sample 1", "9\n-2 1 -3 4 -1 2 1 -5 4\n", "6\n"),
            _case("sample-2", "Sample 2", "1\n5\n", "5\n"),
        ],
        [
            _case("hidden-1", "Hidden test 1", "4\n-8 -3 -6 -2\n", "-2\n"),
            _case("hidden-2", "Hidden test 2", "5\n5 4 -1 7 8\n", "23\n"),
        ],
    ),
    "binary-search": _question(
        "binary-search",
        "Binary Search",
        "easy",
        ["Array", "Binary Search"],
        "Given a sorted integer array and a target, return the target's zero-based index or -1 if it is absent. Input: n, n sorted integers, then target.",
        ["0 <= n <= 100,000.", "Values are sorted in non-decreasing order."],
        """import java.util.*;

public class Main {
    static int solve(int[] values, int target) {
        // TODO: search the sorted array and return the target index, or -1.
        throw new UnsupportedOperationException("Implement solve");
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        int[] values = new int[n];
        for (int i = 0; i < n; i++) values[i] = scanner.nextInt();
        int target = scanner.nextInt();
        System.out.println(solve(values, target));
    }
}""",
        [
            _case("sample-1", "Sample 1", "6\n-1 0 3 5 9 12\n9\n", "4\n"),
            _case("sample-2", "Sample 2", "4\n1 3 5 6\n2\n", "-1\n"),
        ],
        [
            _case("hidden-1", "Hidden test 1", "0\n7\n", "-1\n"),
            _case("hidden-2", "Hidden test 2", "5\n2 4 6 8 10\n2\n", "0\n"),
        ],
    ),
    "reverse-array": _question(
        "reverse-array",
        "Reverse an Array",
        "easy",
        ["Array", "Two Pointers"],
        "Reverse the order of the given integer array and print the resulting values. Input: n followed by n integers. Output: the reversed values separated by spaces.",
        ["0 <= n <= 100,000.", "Each value fits in a signed 32-bit integer."],
        """import java.util.*;

public class Main {
    static int[] solve(int[] values) {
        // TODO: reverse values in place or return a reversed copy.
        throw new UnsupportedOperationException("Implement solve");
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        int[] values = new int[n];
        for (int i = 0; i < n; i++) values[i] = scanner.nextInt();
        int[] answer = solve(values);
        for (int i = 0; i < answer.length; i++) {
            if (i > 0) System.out.print(" ");
            System.out.print(answer[i]);
        }
        System.out.println();
    }
}""",
        [
            _case("sample-1", "Sample 1", "5\n1 2 3 4 5\n", "5 4 3 2 1\n"),
            _case("sample-2", "Sample 2", "3\n-1 0 7\n", "7 0 -1\n"),
        ],
        [
            _case("hidden-1", "Hidden test 1", "0\n", "\n"),
            _case("hidden-2", "Hidden test 2", "1\n9\n", "9\n"),
        ],
    ),
    "valid-anagram": _question(
        "valid-anagram",
        "Valid Anagram",
        "easy",
        ["String", "Hash Map"],
        "Given two lowercase English strings, determine whether the second string is an anagram of the first. Input: the two strings on separate lines. Output: true or false.",
        ["0 <= string length <= 100,000.", "Strings contain lowercase English letters."],
        """import java.util.*;

public class Main {
    static boolean solve(String first, String second) {
        // TODO: compare the character frequencies.
        throw new UnsupportedOperationException("Implement solve");
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String first = scanner.nextLine();
        String second = scanner.nextLine();
        System.out.println(solve(first, second));
    }
}""",
        [
            _case("sample-1", "Sample 1", "anagram\nnagaram\n", "true\n"),
            _case("sample-2", "Sample 2", "rat\ncar\n", "false\n"),
        ],
        [
            _case("hidden-1", "Hidden test 1", "a\nab\n", "false\n"),
            _case("hidden-2", "Hidden test 2", "\n\n", "true\n"),
        ],
    ),
    "contains-duplicate": _question(
        "contains-duplicate",
        "Contains Duplicate",
        "easy",
        ["Array", "Hash Set"],
        "Return true if any integer appears at least twice in the array; otherwise return false. Input: n followed by n integers.",
        ["0 <= n <= 100,000.", "Each value fits in a signed 32-bit integer."],
        """import java.util.*;

public class Main {
    static boolean solve(int[] values) {
        // TODO: detect whether a value has already appeared.
        throw new UnsupportedOperationException("Implement solve");
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        int[] values = new int[n];
        for (int i = 0; i < n; i++) values[i] = scanner.nextInt();
        System.out.println(solve(values));
    }
}""",
        [
            _case("sample-1", "Sample 1", "4\n1 2 3 1\n", "true\n"),
            _case("sample-2", "Sample 2", "4\n1 2 3 4\n", "false\n"),
        ],
        [
            _case("hidden-1", "Hidden test 1", "2\n-5 -5\n", "true\n"),
            _case("hidden-2", "Hidden test 2", "0\n", "false\n"),
        ],
    ),
    "maximum-sum-subarray-size-k": _question(
        "maximum-sum-subarray-size-k",
        "Maximum Sum Subarray of Size K",
        "easy",
        ["Array", "Sliding Window"],
        "Given an integer array and a positive integer k, return the largest sum of any contiguous subarray containing exactly k elements. Input: n and k, followed by n integers.",
        ["1 <= k <= n <= 100,000.", "Each value is between -10,000 and 10,000."],
        """import java.util.*;

public class Main {
    static long solve(int[] values, int k) {
        // TODO: compute the maximum sum among windows of exactly k elements.
        throw new UnsupportedOperationException("Implement solve");
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        int k = scanner.nextInt();
        int[] values = new int[n];
        for (int i = 0; i < n; i++) values[i] = scanner.nextInt();
        System.out.println(solve(values, k));
    }
}""",
        [
            _case("sample-1", "Sample 1", "6 3\n2 1 5 1 3 2\n", "9\n"),
            _case("sample-2", "Sample 2", "5 2\n-1 -2 -3 -4 -5\n", "-3\n"),
        ],
        [
            _case("hidden-1", "Hidden test 1", "3 1\n4 -8 6\n", "6\n"),
            _case("hidden-2", "Hidden test 2", "4 4\n1 2 3 4\n", "10\n"),
        ],
    ),
    "subarray-sum-equals-k": _question(
        "subarray-sum-equals-k",
        "Subarray Sum Equals K",
        "medium",
        ["Array", "Prefix Sum", "Hash Map"],
        "Return the number of contiguous, non-empty subarrays whose sum equals k. Input: n and k, followed by n integers.",
        ["0 <= n <= 100,000.", "Values and k are between -10,000 and 10,000."],
        """import java.util.*;

public class Main {
    static long solve(int[] values, int k) {
        // TODO: count all contiguous subarrays whose sum equals k.
        throw new UnsupportedOperationException("Implement solve");
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        int k = scanner.nextInt();
        int[] values = new int[n];
        for (int i = 0; i < n; i++) values[i] = scanner.nextInt();
        System.out.println(solve(values, k));
    }
}""",
        [
            _case("sample-1", "Sample 1", "3 2\n1 1 1\n", "2\n"),
            _case("sample-2", "Sample 2", "3 3\n1 2 3\n", "2\n"),
        ],
        [
            _case("hidden-1", "Hidden test 1", "3 0\n-1 -1 1\n", "1\n"),
            _case("hidden-2", "Hidden test 2", "0 0\n", "0\n"),
        ],
    ),
    "move-zeroes": _question(
        "move-zeroes",
        "Move Zeroes",
        "easy",
        ["Array", "Two Pointers"],
        "Move all zeroes to the end of the array while preserving the relative order of non-zero values. Input: n followed by n integers.",
        ["0 <= n <= 100,000.", "Each value fits in a signed 32-bit integer."],
        """import java.util.*;

public class Main {
    static int[] solve(int[] values) {
        // TODO: move zeroes to the end without reordering non-zero values.
        throw new UnsupportedOperationException("Implement solve");
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        int[] values = new int[n];
        for (int i = 0; i < n; i++) values[i] = scanner.nextInt();
        int[] answer = solve(values);
        for (int i = 0; i < answer.length; i++) {
            if (i > 0) System.out.print(" ");
            System.out.print(answer[i]);
        }
        System.out.println();
    }
}""",
        [
            _case("sample-1", "Sample 1", "5\n0 1 0 3 12\n", "1 3 12 0 0\n"),
            _case("sample-2", "Sample 2", "1\n0\n", "0\n"),
        ],
        [
            _case("hidden-1", "Hidden test 1", "4\n1 2 3 4\n", "1 2 3 4\n"),
            _case("hidden-2", "Hidden test 2", "0\n", "\n"),
        ],
    ),
}


def list_question_summaries() -> list[dict[str, Any]]:
    return [
        {
            "id": question["id"],
            "title": question["title"],
            "difficulty": question["difficulty"],
            "topic_tags": question["topic_tags"],
        }
        for question in QUESTIONS.values()
    ]


def get_question_detail(question_id: str) -> dict[str, Any] | None:
    question = QUESTIONS.get(question_id)
    if question is None:
        return None

    return {
        "id": question["id"],
        "title": question["title"],
        "difficulty": question["difficulty"],
        "topic_tags": question["topic_tags"],
        "statement": question["statement"],
        "constraints": question["constraints"],
        "examples": question["examples"],
        "starter_code": question["starter_code"],
        "public_test_cases": question["public_test_cases"],
        "hidden_test_case_count": len(question["hidden_test_cases"]),
    }
