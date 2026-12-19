
export const quizData = {
  javascript: {
    title: "JavaScript Basics Quiz",
    questions: [
      {
        question: "What is the output of typeof [] ?",
        options: ["object", "array", "null", "undefined"],
        answer: "object",
        explanation:
          "In JavaScript, arrays are objects. typeof [] returns 'object'. Use Array.isArray() to specifically check whether a value is an array.",
      },
      {
        question: "Which keyword declares a constant?",
        options: ["var", "let", "const", "static"],
        answer: "const",
        explanation:
          "The const keyword declares a block-scoped variable that cannot be reassigned after initialization.",
      },
      {
        question: "Which method converts JSON to object?",
        options: [
          "JSON.parse()",
          "JSON.stringify()",
          "JSON.object()",
          "JSON.convert()",
        ],
        answer: "JSON.parse()",
        explanation:
          "JSON.parse() converts a JSON string into a JavaScript object. JSON.stringify() performs the reverse operation.",
      },
      {
        question: "Which company created JavaScript?",
        options: ["Google", "Netscape", "Microsoft", "Oracle"],
        answer: "Netscape",
        explanation:
          "JavaScript was created by Brendan Eich at Netscape in 1995.",
      },
      {
        question: "Which symbol is used for comments?",
        options: ["//", "#", "--", "**"],
        answer: "//",
        explanation:
          "Two forward slashes (//) are used for single-line comments in JavaScript.",
      },
      {
        question: "Which loop runs at least once?",
        options: ["for", "while", "do while", "foreach"],
        answer: "do while",
        explanation:
          "A do...while loop executes its body before checking the condition, so it always runs at least once.",
      },
      {
        question: "Which operator checks strict equality?",
        options: ["==", "=", "===", "!="],
        answer: "===",
        explanation:
          "The === operator checks both value and data type without performing type coercion.",
      },
      {
        question: "Which keyword creates a class?",
        options: ["object", "class", "constructor", "prototype"],
        answer: "class",
        explanation:
          "The class keyword is used to define classes in JavaScript, providing a structured way to create objects and implement inheritance.",
      },
      {
        question: "What is NaN?",
        options: [
          "Number",
          "Not a Number",
          "Null",
          "Boolean",
        ],
        answer: "Not a Number",
        explanation:
          "NaN stands for Not a Number. It represents an invalid numerical result, although its JavaScript type is number.",
      },
      {
        question: "Which method adds item to array end?",
        options: ["push", "pop", "shift", "slice"],
        answer: "push",
        explanation:
          "The push() method adds one or more elements to the end of an array and returns its new length.",
      },
    ],
  },

  react: {
    title: "React Fundamentals Quiz",
    questions: [
      {
        question: "Who developed React?",
        options: ["Google", "Facebook", "Microsoft", "Netflix"],
        answer: "Facebook",
        explanation:
          "React was developed by Facebook, now Meta, and publicly released in 2013.",
      },
      {
        question: "What is JSX?",
        options: [
          "Java Syntax",
          "HTML in JS",
          "Database",
          "Framework",
        ],
        answer: "HTML in JS",
        explanation:
          "JSX is a JavaScript syntax extension that allows developers to write HTML-like markup inside JavaScript.",
      },
      {
        question: "Which hook manages state?",
        options: [
          "useEffect",
          "useRef",
          "useState",
          "useMemo",
        ],
        answer: "useState",
        explanation:
          "useState is a React Hook used to declare and manage state in functional components.",
      },
      {
        question: "React is a?",
        options: [
          "Library",
          "Database",
          "Language",
          "OS",
        ],
        answer: "Library",
        explanation:
          "React is a JavaScript library used for building interactive user interfaces.",
      },
      {
        question: "What is Virtual DOM?",
        options: [
          "Copy of DOM",
          "Database",
          "Server",
          "API",
        ],
        answer: "Copy of DOM",
        explanation:
          "The Virtual DOM is a lightweight representation of the actual DOM. React uses it to determine which UI updates are necessary.",
      },
    ],
  },

  dsa: {
    title: "DSA Quiz",
    questions: [
      {
        question: "FIFO is used in?",
        options: [
          "Queue",
          "Stack",
          "Tree",
          "Graph",
        ],
        answer: "Queue",
        explanation:
          "FIFO means First In, First Out. A queue removes elements in the same order they were inserted.",
      },
      {
        question: "LIFO is used in?",
        options: [
          "Queue",
          "Stack",
          "Tree",
          "Graph",
        ],
        answer: "Stack",
        explanation:
          "LIFO means Last In, First Out. A stack removes the most recently inserted element first.",
      },
      {
        question: "Binary Search complexity?",
        options: [
          "O(n)",
          "O(log n)",
          "O(n²)",
          "O(1)",
        ],
        answer: "O(log n)",
        explanation:
          "Binary Search repeatedly divides the search space into half. Its time complexity is O(log n) when the input is sorted.",
      },
      {
        question: "Which DS uses nodes?",
        options: [
          "Linked List",
          "Array",
          "String",
          "Stack",
        ],
        answer: "Linked List",
        explanation:
          "A linked list consists of nodes. Each node stores data and a reference to the next node.",
      },
      {
        question: "Root node belongs to?",
        options: [
          "Tree",
          "Queue",
          "Stack",
          "Array",
        ],
        answer: "Tree",
        explanation:
          "A tree is a hierarchical data structure that starts with a root node, from which child nodes branch out.",
      },
    ],
  },

  systemdesign: {
    title: "System Design Quiz",
    questions: [
      {
        question: "What improves performance?",
        options: [
          "Caching",
          "Deleting DB",
          "Looping",
          "Compilation",
        ],
        answer: "Caching",
        explanation:
          "Caching stores frequently accessed data temporarily, reducing repeated database requests and improving response time.",
      },
      {
        question: "Redis is mainly used for?",
        options: [
          "Caching",
          "Frontend",
          "Compiler",
          "Testing",
        ],
        answer: "Caching",
        explanation:
          "Redis is an in-memory data store commonly used for caching, session management and fast data access.",
      },
      {
        question: "Load Balancer is used for?",
        options: [
          "Traffic Distribution",
          "Database",
          "Coding",
          "Authentication",
        ],
        answer: "Traffic Distribution",
        explanation:
          "A load balancer distributes incoming network traffic across multiple servers to improve availability and performance.",
      },
      {
        question: "Horizontal Scaling means?",
        options: [
          "Add Servers",
          "Increase RAM",
          "Delete Data",
          "Compression",
        ],
        answer: "Add Servers",
        explanation:
          "Horizontal scaling means adding more servers or instances to handle increased application traffic.",
      },
      {
        question: "CDN improves?",
        options: [
          "Content Delivery",
          "Database",
          "Compiler",
          "Security",
        ],
        answer: "Content Delivery",
        explanation:
          "A Content Delivery Network distributes content through geographically distributed servers to reduce latency and improve delivery speed.",
      },
    ],
  },
};
