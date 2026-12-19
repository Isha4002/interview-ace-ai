
const model = require("../config/gemini");

const JUDGE0_URL =
  process.env.JUDGE0_API_URL || "https://ce.judge0.com";

const LANGUAGE_IDS = {
  java: 62,
  python: 71,
  cpp: 54,
  javascript: 63,
};

const problemCache = new Map();

const getCacheKey = (title) =>
  String(title || "").trim().toLowerCase();

// Built-in offline problem data
const builtInProblems = {
  "two sum": {
    description:
      "Given an array of integers and a target, return the indices of the two numbers whose sum equals the target. Each input has exactly one solution. You cannot use the same element twice.",

    inputFormat:
      "First line: n (number of elements). Second line: target. Third line: n space-separated integers.",

    examples: [
      {
        input: "4\n9\n2 7 11 15",
        output: "0 1",
        explanation: "2 + 7 = 9, so the answer is indices 0 and 1.",
      },
      {
        input: "3\n6\n3 2 4",
        output: "1 2",
        explanation: "2 + 4 = 6.",
      },
    ],

    constraints: [
      "2 <= n <= 10000",
      "-10^9 <= nums[i] <= 10^9",
      "Exactly one solution exists.",
    ],

    hints: [
      "Try checking every pair of numbers.",
      "A HashMap can improve the time complexity.",
      "For every number, search for target - number.",
    ],

    starterCode: {
      java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int target = sc.nextInt();

        int[] nums = new int[n];

        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextInt();
        }

        Map<Integer, Integer> map = new HashMap<>();

        for (int i = 0; i < n; i++) {
            int complement = target - nums[i];

            if (map.containsKey(complement)) {
                System.out.println(map.get(complement) + " " + i);
                return;
            }

            map.put(nums[i], i);
        }
    }
}`,

      python: `n = int(input())
target = int(input())
nums = list(map(int, input().split()))

seen = {}

for i, num in enumerate(nums):
    complement = target - num

    if complement in seen:
        print(seen[complement], i)
        break

    seen[num] = i`,

      cpp: `#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

int main() {
    int n, target;
    cin >> n >> target;

    vector<int> nums(n);

    for (int i = 0; i < n; i++) {
        cin >> nums[i];
    }

    unordered_map<int, int> mp;

    for (int i = 0; i < n; i++) {
        int complement = target - nums[i];

        if (mp.find(complement) != mp.end()) {
            cout << mp[complement] << " " << i;
            return 0;
        }

        mp[nums[i]] = i;
    }

    return 0;
}`,

      javascript: `const fs = require("fs");
const input = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);

const n = input[0];
const target = input[1];
const nums = input.slice(2, 2 + n);

const seen = new Map();

for (let i = 0; i < n; i++) {
    const complement = target - nums[i];

    if (seen.has(complement)) {
        console.log(seen.get(complement), i);
        break;
    }

    seen.set(nums[i], i);
}`,
    },

    testCases: [
      {
        input: "4\n9\n2 7 11 15",
        expectedOutput: "0 1",
      },
      {
        input: "3\n6\n3 2 4",
        expectedOutput: "1 2",
      },
      {
        input: "2\n6\n3 3",
        expectedOutput: "0 1",
      },
      {
        input: "5\n10\n1 5 7 3 9",
        expectedOutput: "1 3",
      },
      {
        input: "4\n0\n-3 4 3 90",
        expectedOutput: "0 2",
      },
    ],
  },
};

// Execute code using Judge0
const executeCode = async (code, language, input = "") => {
  if (!LANGUAGE_IDS[language]) {
    throw new Error("Unsupported programming language.");
  }

  const submissionResponse = await fetch(
    `${JUDGE0_URL}/submissions?base64_encoded=false&wait=false`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        source_code: code,
        language_id: LANGUAGE_IDS[language],
        stdin: input,
      }),
      signal: AbortSignal.timeout(15000),
    }
  );

  if (!submissionResponse.ok) {
    throw new Error("Judge0 submission failed.");
  }

  const submission = await submissionResponse.json();

  if (!submission.token) {
    throw new Error("Judge0 did not return a submission token.");
  }

  let result;

  for (let attempt = 0; attempt < 20; attempt++) {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const response = await fetch(
      `${JUDGE0_URL}/submissions/${submission.token}?base64_encoded=false`,
      {
        signal: AbortSignal.timeout(15000),
      }
    );

    if (!response.ok) {
      throw new Error("Could not retrieve Judge0 result.");
    }

    result = await response.json();

    if (result.status?.id > 2) {
      break;
    }
  }

  if (!result || result.status?.id <= 2) {
    throw new Error("Code execution timed out.");
  }

  return result;
};

// Generate problem using Gemini, with offline fallback
const generateProblem = async (req, res) => {
  const { title, difficulty, topic } = req.body;

  if (!title || !difficulty || !topic) {
    return res.status(400).json({
      success: false,
      message: "Problem details are required.",
    });
  }

  const cacheKey = getCacheKey(title);

  if (problemCache.has(cacheKey)) {
    return res.status(200).json({
      success: true,
      cached: true,
      usedFallback: false,
      problem: problemCache.get(cacheKey),
    });
  }

  try {
    const prompt = `
You are an expert DSA problem setter.

Generate a correct coding interview problem.

Title: ${title}
Difficulty: ${difficulty}
Topic: ${topic}

Return ONLY valid JSON with this structure:

{
  "description": "",
  "inputFormat": "",
  "examples": [
    {
      "input": "",
      "output": "",
      "explanation": ""
    }
  ],
  "constraints": [],
  "hints": [],
  "starterCode": {
    "java": "",
    "python": "",
    "cpp": "",
    "javascript": ""
  },
  "testCases": [
    {
      "input": "",
      "expectedOutput": ""
    }
  ]
}

Rules:
1. Generate exactly 2 examples and 5 test cases.
2. Use one consistent input format.
3. All starter programs must be complete executable programs.
4. Java must use public class Main.
5. All languages must print the same output format.
6. Verify expected outputs.
7. Return JSON only.
`;

    const result = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
      generationConfig: {
        responseMimeType: "application/json",
        maxOutputTokens: 3500,
        temperature: 0.1,
      },
    });

    const problem = JSON.parse(result.response.text());

    if (
      !problem.description ||
      !problem.starterCode ||
      !problem.testCases?.length ||
      !problem.examples?.length ||
      !problem.inputFormat
    ) {
      throw new Error("Gemini returned incomplete problem data.");
    }

    problemCache.set(cacheKey, problem);

    return res.status(200).json({
      success: true,
      cached: false,
      usedFallback: false,
      problem,
    });
  } catch (error) {
    console.error("Gemini problem generation error:", error.message);

    const fallback = builtInProblems[cacheKey];

    if (fallback) {
      problemCache.set(cacheKey, fallback);

      return res.status(200).json({
        success: true,
        cached: false,
        usedFallback: true,
        notice:
          "Gemini is temporarily unavailable. A built-in problem has been loaded.",
        problem: fallback,
      });
    }

    return res.status(200).json({
      success: true,
      cached: false,
      usedFallback: true,
      descriptionOnly: true,
      notice:
        "Gemini is unavailable. The local problem description is available, but offline test cases are not configured for this problem yet.",
      problem: null,
    });
  }
};

// Submit code against test cases
const submitProblem = async (req, res) => {
  try {
    const { title, code, language } = req.body;

    if (!title || !code || !LANGUAGE_IDS[language]) {
      return res.status(400).json({
        success: false,
        message: "Title, code and valid language are required.",
      });
    }

    const cacheKey = getCacheKey(title);

    // Use cached problem if available
    let problem = problemCache.get(cacheKey);

    // If Gemini has not generated it, try built-in fallback
    if (!problem) {
      problem = builtInProblems[cacheKey];

      if (problem) {
        problemCache.set(cacheKey, problem);
      }
    }

    if (!problem || !Array.isArray(problem.testCases) || !problem.testCases.length) {
      return res.status(503).json({
        success: false,
        message:
          "Offline submission is not configured for this problem yet. Run Code is still available.",
      });
    }

    const results = [];

    for (let i = 0; i < problem.testCases.length; i++) {
      const test = problem.testCases[i];

      const execution = await executeCode(
        code,
        language,
        test.input
      );

      const actualOutput = (execution.stdout || "").trim();
      const expectedOutput = String(test.expectedOutput).trim();

      const passed =
        execution.status?.id === 3 &&
        actualOutput === expectedOutput;

      results.push({
        testCase: i + 1,
        passed,
        expected: expectedOutput,
        actual: actualOutput,
        error:
          execution.compile_output ||
          execution.stderr ||
          execution.message ||
          "",
        status: execution.status?.description,
      });

      if (!passed) {
        break;
      }
    }

    const passedCount = results.filter((r) => r.passed).length;
    const allPassed = passedCount === problem.testCases.length;

    return res.status(200).json({
      success: true,
      allPassed,
      passedCount,
      totalTests: problem.testCases.length,
      results,
      message: allPassed
        ? "All test cases passed!"
        : "Some test cases failed.",
    });
  } catch (error) {
    console.error("Submission error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message || "Submission failed.",
    });
  }
};

// Run code with custom input
const runProblem = async (req, res) => {
  try {
    const { code, language, input = "" } = req.body;

    if (!code || !LANGUAGE_IDS[language]) {
      return res.status(400).json({
        success: false,
        message: "Valid code and language are required.",
      });
    }

    const result = await executeCode(code, language, input);

    return res.status(200).json({
      success: true,
      output: result.stdout || "",
      error:
        result.compile_output ||
        result.stderr ||
        result.message ||
        "",
      status: result.status?.description || "Unknown",
      executionTime: result.time,
      memory: result.memory,
    });
  } catch (error) {
    console.error("Run code error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message || "Code execution failed.",
    });
  }
};

module.exports = {
  generateProblem,
  submitProblem,
  runProblem,
};
