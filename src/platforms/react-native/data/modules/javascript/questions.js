
export const javascriptQuestions = [
  {
    id: 'js-001',
    question: 'What is JavaScript?',
    difficulty: 'beginner',

    answer: `
JavaScript is a high-level, dynamically typed
programming language used to build interactive
applications and implement application logic.
`,

    code: `const name = 'React Native'
console.log(name)`,

    interviewTip:
      'Explain how JavaScript is used in React Native.',

    tags: ['javascript', 'fundamentals'],
  },

  {
    id: 'js-002',
    question: 'What is the difference between let, const and var?',
    difficulty: 'beginner',

    answer: `
var is function-scoped, while let and const are
block-scoped. const prevents reassignment of
the variable binding.
`,

    code: `let count = 1
count = 2

const appName = 'Interview Hub'`,

    interviewTip:
      'Explain scope, hoisting, and reassignment.',

    tags: ['javascript', 'variables'],
  },
]
