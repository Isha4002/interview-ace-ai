
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Editor from "@monaco-editor/react";
import API from "../api/api";
import questions from "../data/questions";

// Built-in descriptions for all 30 DSA problems.
// These are used whenever Gemini is unavailable.
const fallbackProblems = {
  "Two Sum": {
    description: "Given an array of integers nums and an integer target, return the indices of the two numbers whose sum equals target. You may assume that each input has exactly one solution, and you may not use the same element twice.",
    examples: [
      { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "nums[0] + nums[1] = 2 + 7 = 9." },
      { input: "nums = [3,2,4], target = 6", output: "[1,2]", explanation: "nums[1] + nums[2] = 2 + 4 = 6." },
    ],
    constraints: ["2 <= nums.length <= 10⁴", "Each input has exactly one solution.", "Do not use the same element twice."],
    hints: ["A brute-force solution checks every pair.", "Try using a HashMap to store previously seen numbers.", "For each number, search for target - number."]
  },
  "Best Time to Buy and Sell Stock": {
    description: "You are given an array prices where prices[i] is the price of a stock on the ith day. Choose one day to buy and a different day in the future to sell. Return the maximum profit. If no profit is possible, return 0.",
    examples: [
      { input: "prices = [7,1,5,3,6,4]", output: "5", explanation: "Buy at 1 and sell at 6. Profit = 5." },
      { input: "prices = [7,6,4,3,1]", output: "0", explanation: "No profitable transaction is possible." }
    ],
    constraints: ["1 <= prices.length <= 10⁵", "0 <= prices[i] <= 10⁴"],
    hints: ["Track the minimum price seen so far.", "Calculate the profit at each day.", "Update the maximum profit."]
  },
  "Contains Duplicate": {
    description: "Given an integer array nums, return true if any value appears at least twice. Return false if every element is distinct.",
    examples: [
      { input: "nums = [1,2,3,1]", output: "true", explanation: "The number 1 appears more than once." },
      { input: "nums = [1,2,3,4]", output: "false", explanation: "All values are distinct." }
    ],
    constraints: ["1 <= nums.length <= 10⁵", "-10⁹ <= nums[i] <= 10⁹"],
    hints: ["A HashSet can track values already visited.", "Compare the set size with the array length."]
  },
  "Product of Array Except Self": {
    description: "Given an integer array nums, return an array answer where answer[i] is equal to the product of all elements of nums except nums[i]. You must solve it without using division and in O(n) time.",
    examples: [
      { input: "nums = [1,2,3,4]", output: "[24,12,8,6]", explanation: "Each position contains the product of all other elements." },
      { input: "nums = [-1,1,0,-3,3]", output: "[0,0,9,0,0]", explanation: "The zero affects all products except its own position." }
    ],
    constraints: ["2 <= nums.length <= 10⁵", "The product of any prefix or suffix fits in a 32-bit integer."],
    hints: ["Calculate prefix products.", "Calculate suffix products.", "Combine both products for each index."]
  },
  "Maximum Subarray": {
    description: "Given an integer array nums, find the contiguous subarray with the largest sum and return its sum.",
    examples: [
      { input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", output: "6", explanation: "The subarray [4,-1,2,1] has the largest sum, which is 6." },
      { input: "nums = [1]", output: "1", explanation: "The only element is the answer." }
    ],
    constraints: ["1 <= nums.length <= 10⁵", "-10⁴ <= nums[i] <= 10⁴"],
    hints: ["Use Kadane's algorithm.", "At each position, decide whether to extend the previous subarray or start a new one."]
  },
  "Merge Intervals": {
    description: "Given an array of intervals where intervals[i] = [start, end], merge all overlapping intervals and return an array of non-overlapping intervals.",
    examples: [
      { input: "intervals = [[1,3],[2,6],[8,10],[15,18]]", output: "[[1,6],[8,10],[15,18]]", explanation: "[1,3] and [2,6] overlap, so they are merged." },
      { input: "intervals = [[1,4],[4,5]]", output: "[[1,5]]", explanation: "Intervals sharing an endpoint are merged." }
    ],
    constraints: ["1 <= intervals.length <= 10⁴", "Intervals are represented as [start, end]."],
    hints: ["Sort intervals by their starting point.", "Compare each interval with the last merged interval."]
  },
  "Median of Two Sorted Arrays": {
    description: "Given two sorted arrays nums1 and nums2 of sizes m and n, return the median of the two sorted arrays. The overall time complexity must be O(log(m+n)).",
    examples: [
      { input: "nums1 = [1,3], nums2 = [2]", output: "2.0", explanation: "The merged array is [1,2,3]. Its median is 2." },
      { input: "nums1 = [1,2], nums2 = [3,4]", output: "2.5", explanation: "The middle values are 2 and 3. Their average is 2.5." }
    ],
    constraints: ["0 <= m,n <= 1000", "1 <= m+n <= 2000", "Both arrays are sorted."],
    hints: ["Use binary search on the smaller array.", "Find a partition that divides the combined arrays into two balanced halves."]
  },
  "Valid Anagram": {
    description: "Given two strings s and t, return true if t is an anagram of s and false otherwise. An anagram contains exactly the same characters with the same frequencies.",
    examples: [
      { input: 's = "anagram", t = "nagaram"', output: "true", explanation: "Both strings contain the same characters with equal frequencies." },
      { input: 's = "rat", t = "car"', output: "false", explanation: "The character frequencies are different." }
    ],
    constraints: ["1 <= s.length, t.length <= 5 * 10⁴", "Strings contain lowercase English letters."],
    hints: ["Compare character frequencies.", "A frequency array of size 26 is sufficient for lowercase English letters."]
  },
  "Valid Palindrome": {
    description: "Given a string s, determine whether it is a palindrome after converting uppercase letters to lowercase and removing all non-alphanumeric characters.",
    examples: [
      { input: '"A man, a plan, a canal: Panama"', output: "true", explanation: "After cleaning, the string reads the same forward and backward." },
      { input: '"race a car"', output: "false", explanation: "The cleaned string is not a palindrome." }
    ],
    constraints: ["1 <= s.length <= 2 * 10⁵", "s consists of printable ASCII characters."],
    hints: ["Use two pointers, one from each end.", "Skip characters that are not letters or digits.", "Compare characters without case sensitivity."]
  },
  "Longest Substring Without Repeating Characters": {
    description: "Given a string s, find the length of the longest substring without repeating characters.",
    examples: [
      { input: '"abcabcbb"', output: "3", explanation: 'The longest substring is "abc".' },
      { input: '"bbbbb"', output: "1", explanation: 'The longest substring is "b".' }
    ],
    constraints: ["0 <= s.length <= 5 * 10⁴", "s may contain letters, digits, symbols and spaces."],
    hints: ["Use a sliding window.", "Track the last position of each character.", "Move the left pointer when a duplicate is found."]
  },
  "Longest Palindromic Substring": {
    description: "Given a string s, return the longest palindromic substring in s. If multiple answers exist, any one of them is acceptable.",
    examples: [
      { input: '"babad"', output: '"bab"', explanation: '"aba" is also a valid answer.' },
      { input: '"cbbd"', output: '"bb"', explanation: '"bb" is the longest palindrome.' }
    ],
    constraints: ["1 <= s.length <= 1000", "s consists of English letters and digits."],
    hints: ["A palindrome expands equally around its center.", "Try each character and each gap between characters as a center."]
  },
  "Minimum Window Substring": {
    description: "Given strings s and t, return the minimum-length substring of s that contains every character of t, including duplicate characters. Return an empty string if no such substring exists.",
    examples: [
      { input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"', explanation: '"BANC" is the smallest substring containing A, B and C.' },
      { input: 's = "a", t = "a"', output: '"a"', explanation: "The entire string is the answer." }
    ],
    constraints: ["1 <= s.length, t.length <= 10⁵", "s and t consist of English letters."],
    hints: ["Use a sliding window.", "Maintain character frequency counts.", "Shrink the window whenever all required characters are present."]
  },
  "Reverse Linked List": {
    description: "Given the head of a singly linked list, reverse the list and return the new head.",
    examples: [
      { input: "head = [1,2,3,4,5]", output: "[5,4,3,2,1]", explanation: "The links between nodes are reversed." },
      { input: "head = [1,2]", output: "[2,1]", explanation: "The two nodes exchange their order." }
    ],
    constraints: ["The number of nodes is between 0 and 5000.", "-5000 <= Node.val <= 5000"],
    hints: ["Use three pointers: previous, current and next.", "Reverse each node's next pointer."]
  },
  "Merge Two Sorted Lists": {
    description: "You are given the heads of two sorted linked lists. Merge them into one sorted linked list by rearranging the existing nodes and return its head.",
    examples: [
      { input: "list1 = [1,2,4], list2 = [1,3,4]", output: "[1,1,2,3,4,4]", explanation: "The nodes are merged in sorted order." },
      { input: "list1 = [], list2 = [0]", output: "[0]", explanation: "The non-empty list is returned." }
    ],
    constraints: ["The total number of nodes is between 0 and 50.", "-100 <= Node.val <= 100", "Both lists are sorted in non-decreasing order."],
    hints: ["Use a dummy node to simplify list construction.", "Compare the current nodes and attach the smaller one."]
  },
  "Linked List Cycle": {
    description: "Given the head of a linked list, determine whether the linked list contains a cycle. A cycle exists when a node's next pointer points to a previously visited node.",
    examples: [
      { input: "head = [3,2,0,-4], pos = 1", output: "true", explanation: "The last node points back to the node at index 1." },
      { input: "head = [1,2], pos = -1", output: "false", explanation: "There is no cycle." }
    ],
    constraints: ["The number of nodes is between 0 and 10⁴.", "-10⁵ <= Node.val <= 10⁵"],
    hints: ["Use Floyd's slow and fast pointer algorithm.", "Move one pointer one step and the other two steps."]
  },
  "Add Two Numbers": {
    description: "You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each node contains one digit. Add the numbers and return the sum as a linked list.",
    examples: [
      { input: "l1 = [2,4,3], l2 = [5,6,4]", output: "[7,0,8]", explanation: "342 + 465 = 807, represented in reverse order." },
      { input: "l1 = [0], l2 = [0]", output: "[0]", explanation: "0 + 0 = 0." }
    ],
    constraints: ["Each list contains at least one node.", "0 <= Node.val <= 9", "The numbers do not contain leading zeroes except zero itself."],
    hints: ["Add corresponding digits.", "Keep track of the carry.", "Continue while either list or the carry remains."]
  },
  "LRU Cache": {
    description: "Design a data structure that follows the Least Recently Used (LRU) cache policy. Implement get(key), which returns the value or -1, and put(key, value), which inserts or updates a value. Both operations should run in O(1) average time.",
    examples: [
      { input: "capacity = 2; put(1,1), put(2,2), get(1), put(3,3), get(2)", output: "1, -1", explanation: "Key 2 is evicted when key 3 is inserted." }
    ],
    constraints: ["1 <= capacity <= 3000", "0 <= key <= 10⁴", "0 <= value <= 10⁵"],
    hints: ["Use a HashMap for O(1) lookup.", "Use a doubly linked list to maintain usage order.", "Move recently accessed nodes to the front."]
  },
  "Valid Parentheses": {
    description: "Given a string containing only the characters '(', ')', '{', '}', '[' and ']', determine whether the input string is valid. Every opening bracket must be closed by the same type of bracket in the correct order.",
    examples: [
      { input: '"()"', output: "true", explanation: "The brackets are correctly matched." },
      { input: '"([)]"', output: "false", explanation: "The closing brackets are in the wrong order." }
    ],
    constraints: ["1 <= s.length <= 10⁴", "s contains only bracket characters."],
    hints: ["Use a stack.", "Push opening brackets.", "For each closing bracket, check the top of the stack."]
  },
  "Min Stack": {
    description: "Design a stack that supports push, pop, top and getMin operations. All operations must run in O(1) time.",
    examples: [
      { input: "push(-2), push(0), push(-3), getMin(), pop(), top(), getMin()", output: "-3, 0, -2", explanation: "The minimum is updated after each operation." }
    ],
    constraints: ["-2³¹ <= val <= 2³¹ - 1", "Methods must run in constant time."],
    hints: ["Maintain an additional stack of minimum values.", "Update the minimum whenever an element is pushed or popped."]
  },
  "Daily Temperatures": {
    description: "Given an array of daily temperatures, return an array answer where answer[i] is the number of days you must wait after day i to get a warmer temperature. If there is no future warmer day, use 0.",
    examples: [
      { input: "temperatures = [73,74,75,71,69,72,76,73]", output: "[1,1,4,2,1,1,0,0]", explanation: "Each answer indicates the number of days until a warmer temperature." }
    ],
    constraints: ["1 <= temperatures.length <= 10⁵", "30 <= temperatures[i] <= 100"],
    hints: ["Use a monotonic decreasing stack.", "Store indices rather than temperatures.", "Resolve previous days when a warmer temperature appears."]
  },
  "Binary Tree Inorder Traversal": {
    description: "Given the root of a binary tree, return the inorder traversal of its node values. Inorder traversal visits the left subtree, then the root, then the right subtree.",
    examples: [
      { input: "root = [1,null,2,3]", output: "[1,3,2]", explanation: "Visit the left subtree, root, and then right subtree." },
      { input: "root = []", output: "[]", explanation: "An empty tree has an empty traversal." }
    ],
    constraints: ["The number of nodes is between 0 and 100.", "-100 <= Node.val <= 100"],
    hints: ["Use recursion or an explicit stack.", "Visit left, process the current node, then visit right."]
  },
  "Maximum Depth of Binary Tree": {
    description: "Given the root of a binary tree, return its maximum depth. The maximum depth is the number of nodes along the longest path from the root down to a leaf.",
    examples: [
      { input: "root = [3,9,20,null,null,15,7]", output: "3", explanation: "The longest root-to-leaf path contains three nodes." },
      { input: "root = [1,null,2]", output: "2", explanation: "The longest path contains two nodes." }
    ],
    constraints: ["The number of nodes is between 0 and 10⁴.", "-100 <= Node.val <= 100"],
    hints: ["Use DFS recursively.", "The depth is 1 plus the maximum depth of the left and right subtrees."]
  },
  "Validate Binary Search Tree": {
    description: "Given the root of a binary tree, determine whether it is a valid binary search tree. Every node in the left subtree must be smaller than the node, and every node in the right subtree must be greater.",
    examples: [
      { input: "root = [2,1,3]", output: "true", explanation: "All nodes satisfy the BST ordering rules." },
      { input: "root = [5,1,4,null,null,3,6]", output: "false", explanation: "Node 3 violates the upper bound set by node 5." }
    ],
    constraints: ["The number of nodes is between 1 and 10⁴.", "-2³¹ <= Node.val <= 2³¹ - 1"],
    hints: ["Checking only immediate children is insufficient.", "Pass valid minimum and maximum bounds during recursion."]
  },
  "Binary Tree Level Order Traversal": {
    description: "Given the root of a binary tree, return the level order traversal of its nodes' values. Return each level as a separate array.",
    examples: [
      { input: "root = [3,9,20,null,null,15,7]", output: "[[3],[9,20],[15,7]]", explanation: "Nodes are grouped by their depth." },
      { input: "root = [1]", output: "[[1]]", explanation: "The tree has one level." }
    ],
    constraints: ["The number of nodes is between 0 and 2000.", "-1000 <= Node.val <= 1000"],
    hints: ["Use a queue for BFS.", "Process exactly the number of nodes currently in the queue to separate levels."]
  },
  "Number of Islands": {
    description: "Given an m x n grid of '1's (land) and '0's (water), return the number of islands. An island is formed by connecting adjacent land cells horizontally or vertically.",
    examples: [
      { input: 'grid = [["1","1","0"],["1","0","0"],["0","0","1"]]', output: "2", explanation: "There are two separate connected groups of land." },
      { input: 'grid = [["1","1"],["1","1"]]', output: "1", explanation: "All land cells are connected." }
    ],
    constraints: ["1 <= m,n <= 300", "grid[i][j] is '0' or '1'."],
    hints: ["Scan every cell.", "When unvisited land is found, increment the island count.", "Use DFS or BFS to mark all connected land."]
  },
  "Clone Graph": {
    description: "Given a reference to a node in a connected undirected graph, return a deep copy of the graph. Each node contains a value and a list of its neighbors.",
    examples: [
      { input: "adjList = [[2,4],[1,3],[2,4],[1,3]]", output: "A deep copy of the same graph", explanation: "The copied graph must preserve all connections without reusing original nodes." }
    ],
    constraints: ["The number of nodes is between 0 and 100.", "Node values are unique.", "The graph is connected when a starting node is provided."],
    hints: ["Use DFS or BFS.", "Maintain a map from original nodes to their cloned nodes.", "Avoid cloning the same node more than once."]
  },
  "Climbing Stairs": {
    description: "You are climbing a staircase with n steps. Each time you can climb either 1 or 2 steps. Return the number of distinct ways to reach the top.",
    examples: [
      { input: "n = 2", output: "2", explanation: "The ways are 1+1 and 2." },
      { input: "n = 3", output: "3", explanation: "The ways are 1+1+1, 1+2 and 2+1." }
    ],
    constraints: ["1 <= n <= 45"],
    hints: ["The answer for n is the sum of the answers for n-1 and n-2.", "Use dynamic programming or two variables."]
  },
  "Coin Change": {
    description: "You are given an integer array coins representing coin denominations and an integer amount. Return the fewest number of coins needed to make up that amount. If it cannot be made, return -1.",
    examples: [
      { input: "coins = [1,2,5], amount = 11", output: "3", explanation: "11 = 5 + 5 + 1." },
      { input: "coins = [2], amount = 3", output: "-1", explanation: "No combination of the available coins makes 3." }
    ],
    constraints: ["1 <= coins.length <= 12", "1 <= coins[i] <= 2³¹ - 1", "0 <= amount <= 10⁴"],
    hints: ["Use a DP array where dp[x] stores the minimum coins for amount x.", "For each amount, try every coin denomination."]
  },
  "Longest Increasing Subsequence": {
    description: "Given an integer array nums, return the length of the longest strictly increasing subsequence. The elements do not need to be adjacent.",
    examples: [
      { input: "nums = [10,9,2,5,3,7,101,18]", output: "4", explanation: "One longest increasing subsequence is [2,3,7,101]." },
      { input: "nums = [0,1,0,3,2,3]", output: "4", explanation: "One longest increasing subsequence is [0,1,2,3]." }
    ],
    constraints: ["1 <= nums.length <= 2500", "-10⁴ <= nums[i] <= 10⁴"],
    hints: ["A DP solution compares each element with previous elements.", "An optimized solution uses binary search to maintain sequence tails."]
  },
  "Edit Distance": {
    description: "Given two strings word1 and word2, return the minimum number of operations required to convert word1 into word2. The allowed operations are insert, delete and replace a character.",
    examples: [
      { input: 'word1 = "horse", word2 = "ros"', output: "3", explanation: "Three operations are required to convert horse into ros." },
      { input: 'word1 = "intention", word2 = "execution"', output: "5", explanation: "The minimum edit distance is five." }
    ],
    constraints: ["0 <= word1.length, word2.length <= 500", "Strings consist of lowercase English letters."],
    hints: ["Use a two-dimensional DP table.", "If characters match, no new operation is required.", "Otherwise consider insert, delete and replace."]
  }
};

const starterCode = {
  java: `public class Main {
    public static void main(String[] args) {
        // Write your solution here
    }
}`,
  python: `def solve():
    # Write your solution here
    pass

if __name__ == "__main__":
    solve()`,
  cpp: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    // Write your solution here
    return 0;
}`,
  javascript: `function solve() {
    // Write your solution here
}

solve();`
};

function ProblemDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const currentIndex = questions.findIndex(
    (q) => q.id === Number(id)
  );

  const question = questions[currentIndex];

  const [aiProblem, setAiProblem] = useState(null);
  const [aiLoading, setAiLoading] = useState(true);
  const [aiError, setAiError] = useState("");
  const [usedFallback, setUsedFallback] = useState(false);

  const [language, setLanguage] = useState("java");
  const [code, setCode] = useState(starterCode.java);
  const [input, setInput] = useState("");

  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submission, setSubmission] = useState(null);

  // Try Gemini first. If unavailable, load the local description.
  useEffect(() => {
    if (!question) return;

    let cancelled = false;

    const fetchProblem = async () => {
      setAiLoading(true);
      setAiError("");
      setAiProblem(null);
      setUsedFallback(false);
      setOutput("");
      setSubmission(null);
      setInput("");

      try {
        const res = await API.post("/problems/generate", {
          title: question.title,
          difficulty: question.difficulty,
          topic: question.topic,
        });

        if (cancelled) return;

        if (!res.data?.problem) {
          throw new Error("The problem response was empty.");
        }

        setAiProblem(res.data.problem);
        setUsedFallback(Boolean(res.data.usedFallback));

      } catch (error) {
        if (cancelled) return;

        const localProblem = fallbackProblems[question.title];

        if (localProblem) {
          setAiProblem({
            ...localProblem,
            starterCode,
          });
          setUsedFallback(true);
          setAiError("");
        } else {
          setAiError(
            error.response?.data?.message ||
              error.message ||
              "Unable to load this problem."
          );
        }
      } finally {
        if (!cancelled) {
          setAiLoading(false);
        }
      }
    };

    fetchProblem();

    return () => {
      cancelled = true;
    };
  }, [question?.id]);

  const getDifficultyStyle = (difficulty) => {
    if (difficulty === "Easy") return "bg-green-100 text-green-700";
    if (difficulty === "Medium") return "bg-yellow-100 text-yellow-700";
    return "bg-red-100 text-red-700";
  };

  // Change programming language
  const handleLanguageChange = (e) => {
    const lang = e.target.value;

    setLanguage(lang);
    setCode(aiProblem?.starterCode?.[lang] || starterCode[lang]);
    setOutput("");
    setSubmission(null);
  };

  // Reset editor
  const handleReset = () => {
    setCode(aiProblem?.starterCode?.[language] || starterCode[language]);
    setOutput("Editor Reset Successfully 🔄");
    setSubmission(null);
  };

  // Run code using Judge0
  const handleRun = async () => {
    try {
      setLoading(true);
      setSubmission(null);
      setOutput("Executing your code...");

      const res = await API.post("/problems/run", {
        code,
        language,
        input,
      });

      const data = res.data;

      setOutput(
        [
          `Status: ${data.status}`,
          data.output ? `Output:\n${data.output}` : "",
          data.error ? `Error:\n${data.error}` : "",
          data.executionTime
            ? `Execution Time: ${data.executionTime}s`
            : "",
          data.memory ? `Memory: ${data.memory} KB` : "",
        ]
          .filter(Boolean)
          .join("\n\n") || "Execution completed with no output."
      );
    } catch (error) {
      setOutput(
        error.response?.data?.message ||
          "Code execution failed. Check backend connection."
      );
    } finally {
      setLoading(false);
    }
  };

  // Submit against backend test cases
  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      setSubmission(null);
      setOutput("Checking your solution against test cases...");

      const res = await API.post("/problems/submit", {
        title: question.title,
        code,
        language,
      });

      const data = res.data;

      setSubmission(data);

      setOutput(
        `${data.message}\n\nPassed: ${data.passedCount}/${data.totalTests}`
      );
    } catch (error) {
      setOutput(
        error.response?.data?.message ||
          "Submission failed. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Mark solved using existing user counter
  const handleSolved = async () => {
    try {
      const res = await API.put("/auth/dsa");

      localStorage.setItem("user", JSON.stringify(res.data.user));

      setOutput(
        `Problem marked as solved! Total solved: ${res.data.dsaSolved}`
      );
    } catch (error) {
      setOutput(
        error.response?.data?.message ||
          "Unable to update solved count."
      );
    }
  };

  if (!question) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8F7FC]">
        <h1 className="text-3xl font-bold">Problem Not Found</h1>
        <Link to="/practice" className="text-purple-600 mt-4">
          Back to DSA Practice
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F7FC]">
      {/* Navigation */}
      <nav className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap justify-between items-center gap-4">
          <Link to="/dashboard" className="text-2xl font-bold text-purple-700">
            InterviewAce <span className="text-gray-900">AI</span>
          </Link>

          <div className="flex flex-wrap gap-5 text-sm font-medium text-gray-600">
            <Link to="/dashboard" className="hover:text-purple-600">Dashboard</Link>
            <Link to="/aiinterview" className="hover:text-purple-600">AI Interview</Link>
            <Link to="/quiz" className="hover:text-purple-600">Quiz</Link>
            <Link to="/practice" className="text-purple-700 font-bold">DSA Practice</Link>
            <Link to="/resume" className="hover:text-purple-600">Resume Analyzer</Link>
            <Link to="/profile" className="hover:text-purple-600">Profile</Link>
          </div>
        </div>
      </nav>

      <main className="max-w-[1600px] mx-auto p-5 md:p-8">
        {/* Breadcrumbs */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
          <div className="text-sm text-gray-500">
            <Link to="/dashboard" className="hover:text-purple-600">Dashboard</Link>
            {" / "}
            <Link to="/practice" className="hover:text-purple-600">DSA Practice</Link>
            {" / "}
            <span className="text-purple-700 font-semibold">{question.title}</span>
          </div>

          <div className="flex gap-3">
            <button
              disabled={currentIndex === 0}
              onClick={() => navigate(`/problem/${questions[currentIndex - 1].id}`)}
              className="px-4 py-2 bg-white border rounded-lg disabled:opacity-40 hover:border-purple-500"
            >
              ← Previous
            </button>

            <button
              disabled={currentIndex === questions.length - 1}
              onClick={() => navigate(`/problem/${questions[currentIndex + 1].id}`)}
              className="px-4 py-2 bg-white border rounded-lg disabled:opacity-40 hover:border-purple-500"
            >
              Next →
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Problem Description */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border">
            <div className="flex justify-between items-start gap-3 mb-6">
              <div>
                <h1 className="text-3xl font-bold">{question.title}</h1>

                <div className="flex gap-2 mt-3">
                  <span className={`px-3 py-1 rounded-full text-sm ${getDifficultyStyle(question.difficulty)}`}>
                    {question.difficulty}
                  </span>

                  <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                    {question.topic}
                  </span>
                </div>
              </div>

              <Link to="/practice" className="bg-gray-100 px-4 py-2 rounded-lg hover:bg-gray-200">
                Back
              </Link>
            </div>

            <div className="border-b pb-3 mb-5">
              <span className="text-purple-700 font-semibold border-b-2 border-purple-600 pb-3">
                Problem Description
              </span>
            </div>

            {aiLoading && (
              <div className="py-16 text-center">
                <div className="animate-spin w-10 h-10 border-4 border-purple-600 border-t-transparent rounded-full mx-auto" />
                <p className="mt-5 font-semibold text-gray-700">
                  Loading your problem...
                </p>
              </div>
            )}

            {!aiLoading && aiError && (
              <div className="bg-red-50 rounded-xl p-6">
                <p className="text-red-600">{aiError}</p>
                <button
                  onClick={() => navigate(`/problem/${question.id}`)}
                  className="mt-4 bg-red-600 text-white px-5 py-2 rounded-lg"
                >
                  Try Again
                </button>
              </div>
            )}

            {!aiLoading && !aiError && aiProblem && (
              <>
                {usedFallback && (
                  <div className="bg-amber-50 border border-amber-200 text-amber-800 rounded-xl p-4 mb-5">
                    <p className="font-semibold">Offline problem description</p>
                    <p className="text-sm mt-1">
                      Gemini is temporarily unavailable. This problem is loaded from the built-in question library.
                    </p>
                  </div>
                )}

                <h2 className="text-xl font-semibold mb-3">Problem Statement</h2>
                <p className="text-gray-700 leading-8 whitespace-pre-line">
                  {aiProblem.description}
                </p>

                <h2 className="text-xl font-semibold mt-8 mb-3">Examples</h2>

                {aiProblem.examples?.map((example, index) => (
                  <div key={index} className="bg-gray-100 rounded-xl p-4 mb-4">
                    <h3 className="font-semibold mb-2">Example {index + 1}</h3>
                    <p className="font-mono text-sm break-words">Input: {example.input}</p>
                    <p className="font-mono text-sm mt-2 break-words">Output: {example.output}</p>
                    <p className="text-gray-500 mt-3 text-sm">{example.explanation}</p>
                  </div>
                ))}

                <h2 className="text-xl font-semibold mt-8 mb-3">Constraints</h2>
                <ul className="list-disc ml-6 space-y-2 text-gray-700">
                  {aiProblem.constraints?.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>

                <h2 className="text-xl font-semibold mt-8 mb-3">Hints</h2>
                {aiProblem.hints?.map((hint, index) => (
                  <div key={index} className="bg-purple-50 rounded-lg p-3 mb-2 text-gray-700">
                    <span className="font-semibold text-purple-700">Hint {index + 1}: </span>
                    {hint}
                  </div>
                ))}
              </>
            )}
          </div>

          {/* Code Editor */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border">
            <div className="flex justify-between items-center mb-4 gap-3">
              <h2 className="text-2xl font-semibold">Code Editor</h2>

              <select
                value={language}
                onChange={handleLanguageChange}
                className="border rounded-lg px-4 py-2 bg-white"
              >
                <option value="java">Java</option>
                <option value="python">Python</option>
                <option value="cpp">C++</option>
                <option value="javascript">JavaScript</option>
              </select>
            </div>

            <Editor
              height="430px"
              language={language}
              value={code}
              onChange={(value) => {
                setCode(value || "");
                setSubmission(null);
              }}
              theme="vs-dark"
              options={{
                fontSize: 14,
                minimap: { enabled: false },
                automaticLayout: true,
                scrollBeyondLastLine: false,
              }}
            />

            <div className="mt-5">
              <h3 className="font-semibold mb-2">Custom Input</h3>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter input for your program..."
                className="w-full h-24 border rounded-xl p-3 font-mono outline-none focus:ring-2 focus:ring-purple-400"
              />
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 mt-5">
              <button
                onClick={handleRun}
                disabled={loading || submitting || aiLoading || !aiProblem}
                className="bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? "Running..." : "▶ Run Code"}
              </button>

              <button
                onClick={handleSubmit}
                disabled={loading || submitting || aiLoading || !aiProblem}
                className="bg-green-600 text-white px-5 py-3 rounded-xl hover:bg-green-700 disabled:opacity-50"
              >
                {submitting ? "Submitting..." : "✓ Submit"}
              </button>

              <button
                onClick={handleReset}
                className="bg-gray-200 px-5 py-3 rounded-xl hover:bg-gray-300"
              >
                Reset
              </button>
            </div>

            {/* Submission Results */}
            {submission && (
              <div className="mt-5 bg-gray-50 border rounded-xl p-4">
                <h3 className={`font-bold text-lg ${submission.allPassed ? "text-green-600" : "text-red-600"}`}>
                  {submission.allPassed ? "All Test Cases Passed!" : "Submission Failed"}
                </h3>

                <p className="text-gray-600 mt-1">
                  {submission.passedCount} / {submission.totalTests} test cases passed
                </p>

                <div className="space-y-3 mt-4">
                  {submission.results?.map((result) => (
                    <div key={result.testCase} className="bg-white border rounded-lg p-3">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Test Case {result.testCase}</span>
                        <span className={result.passed ? "text-green-600" : "text-red-600"}>
                          {result.passed ? "Passed" : "Failed"}
                        </span>
                      </div>

                      {!result.passed && (
                        <div className="text-sm mt-3 space-y-2">
                          <p className="text-gray-600 break-words">
                            Expected: {result.expected}
                          </p>
                          <p className="text-gray-600 break-words">
                            Actual: {result.actual || "No output"}
                          </p>
                          {result.error && (
                            <p className="text-red-600 whitespace-pre-wrap">
                              {result.error}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Output Console */}
            <div className="mt-6">
              <h3 className="font-semibold mb-2">Output Console</h3>
              <pre className="bg-[#171717] text-green-400 rounded-xl p-4 min-h-[130px] font-mono text-sm whitespace-pre-wrap overflow-auto">
                {output || "Run or submit your code to see results..."}
              </pre>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default ProblemDetails;
