# Learning platform modules

The learning modules are registered in `src/platforms/platformRegistry.js`.

Each registry entry supplies:
- `module`: module metadata and topic definitions
- `questions`: the question bank
- `quizQuestions`: multiple-choice practice questions
- `route`: the module's base route

The Dashboard and desktop/mobile Learning navigation read from this registry. JavaScript and TypeScript are listed first, in that order.

## Added modules

| Module | Route | Topics | Questions |
|---|---|---:|---:|
| TypeScript Fundamentals | `/typescript` | 8 | 16 |
| Native iOS – Swift & SwiftUI | `/native-ios` | 16 | 80 |
| Native Android – Kotlin | `/android` | 17 | 85 |
| Flutter & Dart | `/flutter` | 17 | 85 |

Every added topic starts with five questions. Progress and bookmarks use the existing shared hooks and localStorage keys.

TypeScript is registered immediately after JavaScript and uses the shared module, question-detail, progress, bookmark, and quiz pages. Its data lives in `src/platforms/react-native/data/modules/typescript/`.

To add another platform later, create its `module.js`, `questions.js`, and `quizQuestions.js`, then register the entry in `platformRegistry.js`. For a new route, add the module, question-detail, and practice routes in `src/app/router.jsx`.
