export const javascriptQuizQuestions = [
  {
    id: 'quiz-js-001',
    question: 'Which array method returns a new array after transforming each element?',
    options: [
      { value: 'A', label: 'forEach' },
      { value: 'B', label: 'map' },
      { value: 'C', label: 'reduce' },
      { value: 'D', label: 'find' },
    ],
    correctAnswer: 'B',
    explanation: 'map() calls a callback for each array element and returns a new array containing the callback results.',
  },
  {
    id: 'quiz-js-002',
    question: 'Which declaration creates a block-scoped variable that cannot be reassigned?',
    options: [
      { value: 'A', label: 'var' },
      { value: 'B', label: 'let' },
      { value: 'C', label: 'const' },
      { value: 'D', label: 'function' },
    ],
    correctAnswer: 'C',
    explanation: 'const is block-scoped and prevents reassignment of the binding. An object or array declared with const can still have its contents mutated.',
  },
  {
    id: 'quiz-js-003',
    question: 'What does an async function return?',
    options: [
      { value: 'A', label: 'A Promise' },
      { value: 'B', label: 'A callback' },
      { value: 'C', label: 'A string' },
      { value: 'D', label: 'A generator' },
    ],
    correctAnswer: 'A',
    explanation: 'An async function always returns a Promise. A returned value becomes the fulfilled value of that Promise.',
  },
  {
    id: 'quiz-js-004',
    question: 'Which operator checks both value and type without coercion?',
    options: [
      { value: 'A', label: '==' },
      { value: 'B', label: '=' },
      { value: 'C', label: '!==' },
      { value: 'D', label: '===' },
    ],
    correctAnswer: 'D',
    explanation: 'The strict equality operator (===) compares values without converting operands to a common type.',
  },
  {
    id: 'quiz-js-005',
    question: 'What is a closure in JavaScript?',
    options: [
      { value: 'A', label: 'A function with access to its lexical scope' },
      { value: 'B', label: 'A function that runs only once' },
      { value: 'C', label: 'A method that closes an object' },
      { value: 'D', label: 'A loop inside a function' },
    ],
    correctAnswer: 'A',
    explanation: 'A closure is formed when a function retains access to variables from its lexical environment, even after the outer function has finished executing.',
  },
]
