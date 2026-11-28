
export const javascriptQuestions = [

  // ==========================================
  // TOPIC 1: JAVASCRIPT BASICS
  // ==========================================

  {
    id: 'js-001',
    topicId: 'js-basics',
    difficulty: 'beginner',
    question: 'What is JavaScript?',

    answer: `
JavaScript is a high-level, dynamically typed,
single-threaded programming language.

It is primarily used to build interactive
applications and handle application logic.

In React Native, JavaScript is used to:
1. Create components.
2. Handle user interactions.
3. Manage application state.
4. Make API requests.
5. Implement business logic.

React Native uses JavaScript or TypeScript
to describe UI and application behavior.
`,

    code: `const appName = 'Mobile Interview Hub';

function greet() {
  return 'Welcome to ' + appName;
}

console.log(greet());`,

    interviewAnswer:
      'JavaScript is a dynamically typed, single-threaded programming language. In React Native, we use it to write component logic, manage state, handle events, communicate with APIs, and implement business functionality.',

    reactNativeRelevance:
      'JavaScript powers the application logic in React Native and works with React to describe the UI.'
  },

  {
    id: 'js-002',
    topicId: 'js-basics',
    difficulty: 'beginner',
    question: 'What are the different data types in JavaScript?',

    answer: `
JavaScript has seven primitive data types:

1. String
2. Number
3. Boolean
4. Undefined
5. Null
6. BigInt
7. Symbol

Objects are non-primitive values.

Arrays, functions, and dates are also objects
in JavaScript.

JavaScript is dynamically typed, meaning a
variable can hold values of different types
during its lifetime.
`,

    code: `let name = 'John';       // String
let age = 30;             // Number
let isActive = true;      // Boolean
let address;              // Undefined
let salary = null;        // Null
let bigNumber = 123n;     // BigInt
let uniqueId = Symbol(); // Symbol

let user = { name: 'John' }; // Object
let numbers = [1, 2, 3];     // Array`,

    interviewAnswer:
      'JavaScript has seven primitive data types: string, number, boolean, undefined, null, bigint, and symbol. Objects are non-primitive types and include arrays and functions.',

    reactNativeRelevance:
      'Understanding data types helps when handling API responses, form values, component props, and application state.'
  },

  {
    id: 'js-003',
    topicId: 'js-basics',
    difficulty: 'beginner',
    question: 'What is the difference between == and ===?',

    answer: `
Both operators compare two values.

== is called loose equality. It performs
type coercion before comparing values.

=== is called strict equality. It compares
both value and type without coercion.

In most application code, === is preferred
because it produces more predictable results.
`,

    code: `console.log(5 == '5');
// true

console.log(5 === '5');
// false

console.log(null == undefined);
// true

console.log(null === undefined);
// false`,

    interviewAnswer:
      'Double equals compares values after type coercion, whereas triple equals compares both value and type without converting them. I generally prefer strict equality to avoid unexpected comparisons.',

    reactNativeRelevance:
      'Strict comparison is useful when checking props, API response values, form inputs, and Redux state.'
  },

  {
    id: 'js-004',
    topicId: 'js-basics',
    difficulty: 'intermediate',
    question: 'What is type coercion in JavaScript?',

    answer: `
Type coercion means converting a value from
one data type to another.

JavaScript performs two types of conversion:

1. Implicit coercion:
   JavaScript automatically converts values.

2. Explicit coercion:
   Developers manually convert values using
   Number(), String(), Boolean(), etc.

Unexpected implicit conversions can create
bugs, especially when comparing API values.
`,

    code: `// Implicit coercion
console.log('5' + 2); // '52'
console.log('5' - 2); // 3
console.log(true + 1); // 2

// Explicit coercion
console.log(Number('100')); // 100
console.log(String(100)); // '100'
console.log(Boolean(1)); // true`,

    interviewAnswer:
      'Type coercion is the conversion of one data type into another. It can happen implicitly through JavaScript or explicitly using conversion methods such as Number, String, and Boolean.',

    reactNativeRelevance:
      'API values often arrive as strings or numbers. Explicit conversion prevents unexpected calculations and conditional rendering bugs.'
  },

  // ==========================================
  // TOPIC 2: VARIABLES AND DATA TYPES
  // ==========================================

  {
    id: 'js-005',
    topicId: 'js-variables',
    difficulty: 'beginner',
    question: 'What is the difference between var, let, and const?',

    answer: `
var:
- Function scoped.
- Can be redeclared.
- Can be reassigned.
- Hoisted and initialized with undefined.

let:
- Block scoped.
- Cannot be redeclared in the same scope.
- Can be reassigned.
- Hoisted but unavailable before initialization.

const:
- Block scoped.
- Cannot be redeclared or reassigned.
- Must be initialized during declaration.
- Hoisted but unavailable before initialization.

const does not make objects immutable.
It prevents reassignment of the binding.
`,

    code: `var name = 'John';
var name = 'David'; // Allowed

let age = 25;
age = 30; // Allowed

const country = 'India';
// country = 'USA'; // TypeError

const user = { name: 'John' };
user.name = 'David'; // Allowed`,

    interviewAnswer:
      'var is function scoped, while let and const are block scoped. let allows reassignment, whereas const does not allow reassignment. I prefer const by default and let when a variable needs to change.',

    reactNativeRelevance:
      'Using let and const appropriately makes React Native code more predictable and prevents accidental variable reassignment.'
  },

  {
    id: 'js-006',
    topicId: 'js-variables',
    difficulty: 'intermediate',
    question: 'What is the difference between null and undefined?',

    answer: `
undefined means a variable has been declared
but has not been assigned a value.

null represents an intentional absence of value.

Examples:

- Uninitialized variable: undefined.
- Missing object property: undefined.
- Explicitly empty value: null.

An important JavaScript behavior is:
typeof null returns "object".
This is a historical language quirk.
`,

    code: `let name;

console.log(name); // undefined

let user = null;

console.log(user); // null

console.log(typeof null); // object
console.log(typeof undefined); // undefined`,

    interviewAnswer:
      'Undefined indicates that a value has not been assigned, while null represents an intentional absence of a value. Also, typeof null returns object because of a historical JavaScript behavior.',

    reactNativeRelevance:
      'This distinction is important when handling optional API fields, initial state, and empty form values.'
  },

  {
    id: 'js-007',
    topicId: 'js-variables',
    difficulty: 'intermediate',
    question: 'What is the difference between primitive and reference types?',

    answer: `
Primitive values include string, number,
boolean, undefined, null, bigint, and symbol.

They are copied by value.

Objects, arrays, and functions are reference
types. Assigning them to another variable
copies the reference, not the object itself.

Therefore, changes through one reference can
be visible through another reference.
`,

    code: `// Primitive
let a = 10;
let b = a;

b = 20;

console.log(a); // 10

// Reference
const user1 = { name: 'John' };
const user2 = user1;

user2.name = 'David';

console.log(user1.name); // David`,

    interviewAnswer:
      'Primitive values are copied by value, whereas objects and arrays are assigned through references. If two variables refer to the same object, modifying it through one variable is visible through the other.',

    reactNativeRelevance:
      'Understanding references is essential for immutable state updates in React and Redux.'
  },

  // ==========================================
  // TOPIC 3: FUNCTIONS AND SCOPE
  // ==========================================

  {
    id: 'js-008',
    topicId: 'js-functions',
    difficulty: 'beginner',
    question: 'What are the different ways to declare a function in JavaScript?',

    answer: `
JavaScript supports several ways to define functions:

1. Function declaration.
2. Function expression.
3. Arrow function.
4. Anonymous function.
5. Immediately Invoked Function Expression (IIFE).

Function declarations are hoisted with their
function body.

Function expressions depend on the variable
declaration and initialization behavior.

Arrow functions do not have their own this.
`,

    code: `// Function declaration
function add(a, b) {
  return a + b;
}

// Function expression
const subtract = function(a, b) {
  return a - b;
};

// Arrow function
const multiply = (a, b) => a * b;

// IIFE
(function() {
  console.log('Executed immediately');
})();`,

    interviewAnswer:
      'We can create functions using declarations, expressions, and arrow functions. Function declarations are hoisted, while arrow functions have lexical this and are commonly used in React components.',

    reactNativeRelevance:
      'Functional components, event handlers, callbacks, and custom hooks all use JavaScript functions.'
  },

  {
    id: 'js-009',
    topicId: 'js-functions',
    difficulty: 'intermediate',
    question: 'What is scope in JavaScript?',

    answer: `
Scope determines where variables and functions
can be accessed in a program.

Main types:

1. Global scope:
   Accessible throughout the available global
   execution environment.

2. Function scope:
   Variables declared with var inside a function
   are available within that function.

3. Block scope:
   Variables declared with let and const are
   accessible within their enclosing block.

JavaScript also uses lexical scope, meaning
scope is determined by where code is written.
`,

    code: `const globalName = 'John';

function test() {
  const functionName = 'David';

  if (true) {
    let blockName = 'Alex';

    console.log(blockName);
  }

  console.log(functionName);
  // console.log(blockName); // ReferenceError
}

test();`,

    interviewAnswer:
      'Scope defines the accessibility of variables. JavaScript supports global, function, and block scope. Lexical scope means an inner function can access variables from its outer scope.',

    reactNativeRelevance:
      'Scope helps prevent variable conflicts between components, functions, and custom hooks.'
  },

  {
    id: 'js-010',
    topicId: 'js-functions',
    difficulty: 'intermediate',
    question: 'What is the difference between parameters and arguments?',

    answer: `
Parameters are variables defined in a function
declaration.

Arguments are the actual values passed when
calling that function.

JavaScript also supports default parameters
and rest parameters.
`,

    code: `function greet(name, city) {
  // name and city are parameters
  return name + ' from ' + city;
}

greet('John', 'Nagpur');
// 'John' and 'Nagpur' are arguments

function add(a = 0, b = 0) {
  return a + b;
}

console.log(add(5)); // 5`,

    interviewAnswer:
      'Parameters are placeholders defined in a function, whereas arguments are actual values supplied when calling the function.',

    reactNativeRelevance:
      'React component props are passed as function arguments and received through component parameters.'
  },

  {
    id: 'js-011',
    topicId: 'js-functions',
    difficulty: 'advanced',
    question: 'What is the difference between call(), apply(), and bind()?',

    answer: `
These methods control the value of this when
calling a regular function.

call():
Invokes a function immediately and accepts
arguments individually.

apply():
Invokes a function immediately and accepts
arguments as an array-like collection.

bind():
Returns a new function with this and optionally
some arguments preconfigured. It does not
invoke the function immediately.
`,

    code: `function introduce(city, country) {
  return this.name + ' from ' + city + ', ' + country;
}

const user = { name: 'John' };

console.log(
  introduce.call(user, 'Nagpur', 'India')
);

console.log(
  introduce.apply(user, ['Nagpur', 'India'])
);

const greetUser = introduce.bind(user, 'Nagpur');

console.log(greetUser('India'));`,

    interviewAnswer:
      'call and apply execute a function immediately with a specified this value. call accepts individual arguments, apply accepts an array-like collection, and bind returns a new function for later execution.',

    reactNativeRelevance:
      'These methods are useful for understanding JavaScript function behavior, callbacks, and this binding in legacy class-based code.'
  },

  // ==========================================
  // TOPIC 4: ARRAYS AND OBJECTS
  // ==========================================

  {
    id: 'js-012',
    topicId: 'js-arrays',
    difficulty: 'beginner',
    question: 'What is the difference between map(), filter(), and reduce()?',

    answer: `
map():
Creates a new array by transforming every
element of the original array.

filter():
Creates a new array containing only elements
that satisfy a condition.

reduce():
Processes array elements and combines them
into a single accumulated result.

All three methods leave the original array
unchanged when their callbacks are pure.
`,

    code: `const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(n => n * 2);

const even = numbers.filter(n => n % 2 === 0);

const total = numbers.reduce(
  (sum, n) => sum + n,
  0
);

console.log(doubled); // [2, 4, 6, 8, 10]
console.log(even);    // [2, 4]
console.log(total);   // 15`,

    interviewAnswer:
      'map transforms every element, filter selects elements based on a condition, and reduce combines elements into a single result such as a sum, object, or grouped collection.',

    reactNativeRelevance:
      'These methods are frequently used to render FlatList data, search results, filter products, and calculate totals.'
  },

  {
    id: 'js-013',
    topicId: 'js-arrays',
    difficulty: 'intermediate',
    question: 'What is the difference between slice() and splice()?',

    answer: `
slice():
Returns a shallow copy of a selected portion
of an array. It does not modify the original.

splice():
Adds, removes, or replaces elements in the
original array. It mutates the array.

slice is commonly preferred when creating
immutable state updates.
`,

    code: `const numbers = [10, 20, 30, 40];

// slice
const selected = numbers.slice(1, 3);

console.log(selected); // [20, 30]
console.log(numbers);  // Original unchanged

// splice
const removed = numbers.splice(1, 2);

console.log(removed);  // [20, 30]
console.log(numbers);  // [10, 40]`,

    interviewAnswer:
      'slice returns a shallow copy without modifying the original array, whereas splice mutates the original array by adding, removing, or replacing elements.',

    reactNativeRelevance:
      'Avoiding direct array mutation is important when updating React state and Redux store values.'
  },

  {
    id: 'js-014',
    topicId: 'js-arrays',
    difficulty: 'intermediate',
    question: 'What is the difference between shallow copy and deep copy?',

    answer: `
A shallow copy creates a new outer object,
but nested objects are still shared references.

A deep copy creates independent copies of
nested objects as well.

Spread syntax and Object.assign create shallow
copies.

structuredClone can create deep copies of
supported structured-cloneable values.

JSON serialization is a limited alternative
and loses certain JavaScript value types.
`,

    code: `const original = {
  name: 'John',
  address: {
    city: 'Nagpur'
  }
};

// Shallow copy
const shallow = { ...original };

shallow.address.city = 'Pune';

console.log(original.address.city);
// Pune

// Deep copy
const deep = structuredClone(original);

deep.address.city = 'Mumbai';

console.log(original.address.city);
// Pune`,

    interviewAnswer:
      'A shallow copy duplicates only the first level, while nested objects continue sharing references. A deep copy duplicates nested data too. I use immutable updates carefully when managing React state.',

    reactNativeRelevance:
      'Shallow copying is common in Redux reducers and component state updates, but nested objects need careful handling.'
  },

  // ==========================================
  // TOPIC 5: ES6+ FEATURES
  // ==========================================

  {
    id: 'js-015',
    topicId: 'js-es6',
    difficulty: 'beginner',
    question: 'What are template literals in JavaScript?',

    answer: `
Template literals use backticks instead of
single or double quotation marks.

They support:

1. String interpolation.
2. Multiline strings.
3. Embedded expressions.

They make dynamic string construction
more readable.
`,

    code: `const name = 'John';
const age = 30;

const message = \`My name is \${name}
and my age is \${age}.\`;

console.log(message);`,

    interviewAnswer:
      'Template literals are strings enclosed in backticks. They allow variable interpolation using dollar-brace syntax and support multiline strings.',

    reactNativeRelevance:
      'Useful for dynamic messages, API URLs, labels, and UI text.'
  },

  {
    id: 'js-016',
    topicId: 'js-es6',
    difficulty: 'intermediate',
    question: 'What are destructuring and the spread operator?',

    answer: `
Destructuring extracts values from arrays
or properties from objects into variables.

The spread operator expands iterable values
or object properties into another array
or object.

Spread creates shallow copies, not deep copies.
`,

    code: `const user = {
  name: 'John',
  age: 30
};

// Object destructuring
const { name, age } = user;

// Array destructuring
const [first, second] = [10, 20];

// Spread operator
const updatedUser = {
  ...user,
  age: 31
};

const numbers = [1, 2, 3];
const newNumbers = [...numbers, 4];`,

    interviewAnswer:
      'Destructuring extracts array elements or object properties into variables. Spread expands iterable values or object properties and is commonly used for immutable updates.',

    reactNativeRelevance:
      'React components frequently destructure props, and spread syntax is commonly used to update state and pass props.'
  },

  {
    id: 'js-017',
    topicId: 'js-es6',
    difficulty: 'intermediate',
    question: 'What are default parameters and rest parameters?',

    answer: `
Default parameters provide fallback values
when an argument is missing or undefined.

Rest parameters collect remaining arguments
into a real array.

A rest parameter must be the last parameter
in a function definition.
`,

    code: `function greet(name = 'Guest') {
  return \`Hello \${name}\`;
}

console.log(greet()); // Hello Guest

function sum(...numbers) {
  return numbers.reduce(
    (total, n) => total + n,
    0
  );
}

console.log(sum(1, 2, 3, 4)); // 10`,

    interviewAnswer:
      'Default parameters provide fallback values for missing or undefined arguments. Rest parameters collect multiple remaining arguments into an array.',

    reactNativeRelevance:
      'Useful when designing reusable utility functions, custom hooks, and configurable components.'
  },

  // ==========================================
  // TOPIC 6: CLOSURES AND HOISTING
  // ==========================================

  {
    id: 'js-018',
    topicId: 'js-closures',
    difficulty: 'intermediate',
    question: 'What is hoisting in JavaScript?',

    answer: `
Hoisting describes how JavaScript handles
declarations during the creation of an
execution context.

Function declarations can be called before
their declaration in the source code.

var declarations are hoisted and initialized
with undefined.

let and const declarations are hoisted too,
but cannot be accessed before initialization
because of the temporal dead zone.
`,

    code: `console.log(name); // undefined
var name = 'John';

// Function declaration
greet(); // Hello

function greet() {
  console.log('Hello');
}

// let and const
// console.log(age); // ReferenceError
let age = 30;`,

    interviewAnswer:
      'Hoisting is JavaScript behavior in which declarations are processed during execution-context creation. Function declarations are available before their definition, var is initialized as undefined, and let and const remain in the temporal dead zone until initialization.',

    reactNativeRelevance:
      'Understanding hoisting helps debug initialization errors and understand JavaScript execution behavior.'
  },

  {
    id: 'js-019',
    topicId: 'js-closures',
    difficulty: 'intermediate',
    question: 'What is a closure in JavaScript?',

    answer: `
A closure occurs when a function retains
access to variables from its lexical scope,
even after the outer function has finished
executing.

Closures are useful for:

1. Data privacy.
2. Maintaining state.
3. Creating function factories.
4. Callbacks and event handlers.
5. Implementing memoization.
`,

    code: `function createCounter() {
  let count = 0;

  return function() {
    count++;
    return count;
  };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3`,

    interviewAnswer:
      'A closure is created when an inner function retains access to variables from its outer lexical scope, even after the outer function has returned.',

    reactNativeRelevance:
      'Closures are important when understanding React hooks, event handlers, callbacks, and stale state issues.'
  },

  {
    id: 'js-020',
    topicId: 'js-closures',
    difficulty: 'advanced',
    question: 'What is the difference between lexical scope and dynamic scope?',

    answer: `
Lexical scope means variable access is
determined by where a function is written
in the source code.

Dynamic scope would determine variable
access based on the runtime call chain.

JavaScript uses lexical scoping.

This is why an inner function can access
variables from its enclosing scope.
`,

    code: `const name = 'Global';

function outer() {
  const name = 'Outer';

  function inner() {
    console.log(name);
  }

  return inner;
}

const fn = outer();

fn(); // Outer`,

    interviewAnswer:
      'JavaScript uses lexical scope, where variable accessibility is determined by the function’s location in the source code, not by where it is called.',

    reactNativeRelevance:
      'Lexical scope explains how closures work in React components and why callbacks can retain old state values.'
  },

  // ==========================================
  // TOPIC 7: ASYNCHRONOUS JAVASCRIPT
  // ==========================================

  {
    id: 'js-021',
    topicId: 'js-async',
    difficulty: 'intermediate',
    question: 'What is a Promise in JavaScript?',

    answer: `
A Promise represents the eventual completion
or failure of an asynchronous operation.

It has three states:

1. Pending.
2. Fulfilled.
3. Rejected.

A promise can be handled using:

- then()
- catch()
- finally()

Once settled, a promise cannot change
to another state.
`,

    code: `const fetchUser = new Promise(
  (resolve, reject) => {
    const success = true;

    if (success) {
      resolve({ name: 'John' });
    } else {
      reject(new Error('Request failed'));
    }
  }
);

fetchUser
  .then(user => console.log(user))
  .catch(error => console.log(error))
  .finally(() => console.log('Completed'));`,

    interviewAnswer:
      'A Promise represents the future result of an asynchronous operation. It starts pending and eventually becomes fulfilled or rejected. We handle it using then, catch, and finally.',

    reactNativeRelevance:
      'Promises are widely used for API requests, AsyncStorage operations, and asynchronous native functionality.'
  },

  {
    id: 'js-022',
    topicId: 'js-async',
    difficulty: 'intermediate',
    question: 'What is the difference between async/await and Promises?',

    answer: `
async/await is syntax built on top of Promises.

An async function always returns a Promise.

await pauses execution inside the async
function until the awaited Promise settles.

It does not block the JavaScript thread.

try/catch can be used for error handling.
`,

    code: `async function getUsers() {
  try {
    const response = await fetch(
      'https://jsonplaceholder.typicode.com/users'
    );

    if (!response.ok) {
      throw new Error('Request failed');
    }

    const users = await response.json();

    return users;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

getUsers();`,

    interviewAnswer:
      'Async/await provides cleaner syntax for working with Promises. It makes asynchronous code easier to read and allows us to handle errors using try/catch. Await suspends the async function, not the entire JavaScript thread.',

    reactNativeRelevance:
      'Used in API services, repository layers, login flows, data fetching, and storage operations.'
  },

  {
    id: 'js-023',
    topicId: 'js-async',
    difficulty: 'advanced',
    question: 'What is the JavaScript event loop?',

    answer: `
JavaScript commonly executes synchronous code
on a call stack.

The event loop coordinates when queued
callbacks are executed.

Important concepts:

1. Call Stack:
   Executes synchronous JavaScript.

2. Runtime APIs:
   Handle operations such as timers and
   certain asynchronous I/O.

3. Task Queue:
   Holds tasks such as timer callbacks.

4. Microtask Queue:
   Holds Promise reaction callbacks.

In typical browser-style event loop ordering,
microtasks are processed before the next task.

Exact scheduling details depend on the runtime.
`,

    code: `console.log('Start');

setTimeout(() => {
  console.log('Timer');
}, 0);

Promise.resolve().then(() => {
  console.log('Promise');
});

console.log('End');

// Start
// End
// Promise
// Timer`,

    interviewAnswer:
      'The event loop coordinates synchronous execution and queued asynchronous callbacks. Promise callbacks run as microtasks, which are generally processed before the next timer task in a browser-style runtime.',

    reactNativeRelevance:
      'Understanding scheduling helps investigate UI responsiveness, asynchronous API operations, and JavaScript execution behavior in React Native.'
  },

  // ==========================================
  // TOPIC 8: ADVANCED JAVASCRIPT
  // ==========================================

  {
    id: 'js-024',
    topicId: 'js-advanced',
    difficulty: 'advanced',
    question: 'What is prototypal inheritance in JavaScript?',

    answer: `
JavaScript uses prototype-based inheritance.

Objects can inherit properties and methods
from another object through their prototype.

When accessing a property, JavaScript first
checks the object itself.

If the property is not found, JavaScript
searches its prototype chain.

Classes in JavaScript provide syntax over
this prototype-based inheritance model.
`,

    code: `const animal = {
  eat() {
    return 'Eating';
  }
};

const dog = Object.create(animal);

dog.bark = function() {
  return 'Barking';
};

console.log(dog.bark()); // Barking
console.log(dog.eat());  // Eating

console.log(
  Object.getPrototypeOf(dog) === animal
); // true`,

    interviewAnswer:
      'Prototypal inheritance allows objects to inherit properties and methods from other objects through the prototype chain. JavaScript classes provide a more familiar syntax over this mechanism.',

    reactNativeRelevance:
      'Helps understand JavaScript objects, class behavior, built-in methods, and inheritance.'
  },

  {
    id: 'js-025',
    topicId: 'js-advanced',
    difficulty: 'advanced',
    question: 'What is the this keyword in JavaScript?',

    answer: `
The this keyword refers to a value determined
by how a regular function is called.

Common cases:

1. Object method:
   this generally refers to the object
   before the dot.

2. Constructor call:
   this refers to the newly created instance.

3. Explicit binding:
   call, apply, and bind can set this.

4. Arrow function:
   Arrow functions inherit this lexically
   from their surrounding scope.

In strict mode, a regular function called
without an explicit receiver has this as
undefined.
`,

    code: `const user = {
  name: 'John',

  greet() {
    console.log(this.name);
  }
};

user.greet(); // John

const greet = () => {
  console.log(this);
};

// Arrow functions do not have their
// own this binding.

function User(name) {
  this.name = name;
}

const person = new User('David');

console.log(person.name); // David`,

    interviewAnswer:
      'The this keyword depends on how a regular function is invoked. Arrow functions do not have their own this; they inherit it from the surrounding lexical scope.',

    reactNativeRelevance:
      'Important for understanding class components, event handlers, callback behavior, and modern functional JavaScript.'
  },
]
