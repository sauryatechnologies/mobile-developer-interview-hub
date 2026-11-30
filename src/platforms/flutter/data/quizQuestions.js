export const flutterQuizQuestions = [
  {
    "id": "flutter-quiz-001",
    "topicId": "flutter-dart-fundamentals",
    "question": "Explain Sound null safety and how you would apply it in Dart Fundamentals.",
    "options": [
      {
        "value": "A",
        "label": "Sound null safety is important because it helps dart types are non-nullable by default; nullable types use ?. Use null-aware operators and promote values after checks instead of force-unwrapping. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "ListView and slivers is important because it helps listView lazily builds scrollable children; slivers provide composable scrolling effects for complex screens and large data sets. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Streams and subscriptions is important because it helps streams emit multiple events. Cancel subscriptions when no longer needed and handle errors and completion explicitly. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Repository pattern is important because it helps a repository hides whether data comes from an API, cache, or database. It centralizes synchronization and mapping decisions. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Sound null safety: Dart types are non-nullable by default; nullable types use ?. Use null-aware operators and promote values after checks instead of force-unwrapping.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "flutter-quiz-002",
    "topicId": "flutter-dart-fundamentals",
    "question": "Explain final, const, and late and how you would apply it in Dart Fundamentals.",
    "options": [
      {
        "value": "A",
        "label": "final, const, and late is important because it helps final assigns once at runtime, const is compile-time constant, and late defers initialization. Choose based on mutability and initialization requirements. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Responsive and adaptive design is important because it helps use available constraints and breakpoints rather than hard-coded device names. Adapt navigation and layout to window size and input mode. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "async/await error handling is important because it helps use try/catch around awaited operations and preserve meaningful error context. Avoid unawaited futures unless their lifecycle and failures are handled. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Use cases and domain entities is important because it helps use cases represent meaningful application actions and domain entities model business concepts. Avoid unnecessary layers for trivial features. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "final, const, and late: final assigns once at runtime, const is compile-time constant, and late defers initialization. Choose based on mutability and initialization requirements.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "flutter-quiz-003",
    "topicId": "flutter-dart-fundamentals",
    "question": "Explain Classes, mixins, and extensions and how you would apply it in Dart Fundamentals.",
    "options": [
      {
        "value": "A",
        "label": "Classes, mixins, and extensions is important because it helps classes model objects, mixins reuse behavior across class hierarchies, and extensions add APIs to existing types without modifying their source. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "SafeArea and MediaQuery is important because it helps safeArea avoids system intrusions; MediaQuery exposes window metrics and accessibility settings. Prefer constraints for local layout decisions. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Isolates is important because it helps isolates have separate memory and communicate through messages. Use them for CPU-heavy work that would otherwise block the UI isolate. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Dependency injection is important because it helps inject repositories and services through constructors or a DI container. Explicit dependencies make tests and replacement implementations easier. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Classes, mixins, and extensions: Classes model objects, mixins reuse behavior across class hierarchies, and extensions add APIs to existing types without modifying their source.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "flutter-quiz-004",
    "topicId": "flutter-dart-fundamentals",
    "question": "Explain Generics and collection operations and how you would apply it in Dart Fundamentals.",
    "options": [
      {
        "value": "A",
        "label": "Generics and collection operations is important because it helps generics preserve type safety in reusable APIs. map, where, and fold transform and aggregate collections without manual mutable loops. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "setState and local state is important because it helps setState schedules a rebuild for the owning State object. Keep it for small local state and avoid placing app-wide business logic in widgets. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "compute and isolate trade-offs is important because it helps move expensive parsing or transformations off the UI isolate when profiling shows jank. Account for message-copying and isolate startup overhead. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Unit tests is important because it helps unit tests verify a function or class in isolation. Use deterministic inputs and test both success and failure paths. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Generics and collection operations: Generics preserve type safety in reusable APIs. map, where, and fold transform and aggregate collections without manual mutable loops.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "flutter-quiz-005",
    "topicId": "flutter-dart-fundamentals",
    "question": "Explain Future, Stream, and async/await and how you would apply it in Dart Fundamentals.",
    "options": [
      {
        "value": "A",
        "label": "Future, Stream, and async/await is important because it helps future represents one eventual result; Stream represents multiple asynchronous events. async/await makes asynchronous control flow readable. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Provider and ChangeNotifier is important because it helps provider exposes dependencies down the widget tree; ChangeNotifier notifies listeners when observed state changes. Dispose owned notifiers correctly. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "http and Dio clients is important because it helps use a configured client for base URL, timeouts, and consistent request behavior. Keep network access behind a repository or service boundary. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Widget tests is important because it helps widget tests build UI in a test environment, find widgets, simulate interactions, and assert rendered output. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Future, Stream, and async/await: Future represents one eventual result; Stream represents multiple asynchronous events. async/await makes asynchronous control flow readable.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "flutter-quiz-006",
    "topicId": "flutter-flutter-architecture-project-structure",
    "question": "Explain Framework, engine, and embedder and how you would apply it in Flutter Architecture & Project Structure.",
    "options": [
      {
        "value": "A",
        "label": "Framework, engine, and embedder is important because it helps the framework provides Dart widgets and libraries; the engine handles rendering and runtime; the embedder integrates Flutter into a platform application. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Riverpod concepts is important because it helps riverpod providers declare dependencies and state independently of BuildContext. Select providers and scopes to control rebuilds and lifetimes. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "JSON serialization is important because it helps map JSON into typed models with generated or manual serializers. Handle absent fields, enum evolution, and malformed responses. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Integration tests is important because it helps integration tests exercise app flows on a device or emulator. Focus on critical journeys and keep test data controlled. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Framework, engine, and embedder: The framework provides Dart widgets and libraries; the engine handles rendering and runtime; the embedder integrates Flutter into a platform application.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "flutter-quiz-007",
    "topicId": "flutter-flutter-architecture-project-structure",
    "question": "Explain Widget, Element, and RenderObject and how you would apply it in Flutter Architecture & Project Structure.",
    "options": [
      {
        "value": "A",
        "label": "Widget, Element, and RenderObject is important because it helps widgets are immutable configuration, Elements hold widget instances in the tree, and RenderObjects perform layout, painting, and hit testing. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Bloc and Cubit is important because it helps cubit exposes methods that emit states; Bloc maps events to states. Immutable state objects make transitions explicit and testable. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Interceptors is important because it helps interceptors centralize headers, authentication, logging, and response handling. Redact secrets and avoid retry loops inside interceptors. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Mocks and fakes is important because it helps fakes provide lightweight working implementations; mocks verify interactions. Inject dependencies rather than relying on global singletons. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Widget, Element, and RenderObject: Widgets are immutable configuration, Elements hold widget instances in the tree, and RenderObjects perform layout, painting, and hit testing.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "flutter-quiz-008",
    "topicId": "flutter-flutter-architecture-project-structure",
    "question": "Explain Feature-first organization and how you would apply it in Flutter Architecture & Project Structure.",
    "options": [
      {
        "value": "A",
        "label": "Feature-first organization is important because it helps organize code by feature with presentation, domain, and data boundaries. Keep shared infrastructure separate from feature-specific rules. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Choosing a state solution is important because it helps choose based on app complexity, team familiarity, testability, and dependency needs. Avoid mixing multiple state systems without a clear boundary. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "HTTP and domain errors is important because it helps separate transport errors, status-code failures, parsing errors, and business validation. Expose actionable states to the UI. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Golden tests is important because it helps golden tests compare rendered output against approved images. Control fonts, platform settings, and dimensions to reduce flaky diffs. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Feature-first organization: Organize code by feature with presentation, domain, and data boundaries. Keep shared infrastructure separate from feature-specific rules.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "flutter-quiz-009",
    "topicId": "flutter-flutter-architecture-project-structure",
    "question": "Explain Packages and plugins and how you would apply it in Flutter Architecture & Project Structure.",
    "options": [
      {
        "value": "A",
        "label": "Packages and plugins is important because it helps packages share Dart code; plugins expose platform-specific functionality. Evaluate maintenance, platform support, permissions, and version compatibility. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Navigator stack is important because it helps navigator manages a stack of routes. Push, pop, and replacement operations should reflect the intended user flow. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Retry and cancellation is important because it helps use bounded backoff for transient safe requests and cancel requests when a screen no longer needs them. Do not retry non-idempotent writes blindly. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "DevTools performance view is important because it helps use the performance timeline to identify frame build and raster bottlenecks. Profile in profile mode on representative hardware. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Packages and plugins: Packages share Dart code; plugins expose platform-specific functionality. Evaluate maintenance, platform support, permissions, and version compatibility.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "flutter-quiz-010",
    "topicId": "flutter-flutter-architecture-project-structure",
    "question": "Explain Build modes and how you would apply it in Flutter Architecture & Project Structure.",
    "options": [
      {
        "value": "A",
        "label": "Build modes is important because it helps debug supports hot reload and diagnostics, profile measures performance, and release optimizes production behavior. Never judge performance from debug mode. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Router API and declarative navigation is important because it helps router APIs model navigation from application state and support browser URLs and deep links more directly than imperative-only navigation. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "SharedPreferences is important because it helps sharedPreferences stores small primitive preferences such as onboarding flags. It is not designed for large structured datasets or secrets. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Rebuild optimization is important because it helps use const widgets, split large widgets, and select state narrowly. Optimize only after identifying unnecessary rebuilds. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Build modes: Debug supports hot reload and diagnostics, profile measures performance, and release optimizes production behavior. Never judge performance from debug mode.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "flutter-quiz-011",
    "topicId": "flutter-widgets-elements-rendering",
    "question": "Explain StatelessWidget and StatefulWidget and how you would apply it in Widgets, Elements & Rendering.",
    "options": [
      {
        "value": "A",
        "label": "StatelessWidget and StatefulWidget is important because it helps statelessWidget describes UI from inputs; StatefulWidget pairs with State for mutable lifecycle-managed state. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Named routes and arguments is important because it helps route names centralize destinations, but typed route abstractions can reduce string and argument errors in larger apps. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "SQLite and sqflite is important because it helps sQLite stores relational data and supports transactions, indexes, and queries. Model schema changes with explicit migrations. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "List and image performance is important because it helps use lazy lists, stable keys, correctly sized images, and caching. Avoid decoding huge images on the UI isolate. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "StatelessWidget and StatefulWidget: StatelessWidget describes UI from inputs; StatefulWidget pairs with State for mutable lifecycle-managed state.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "flutter-quiz-012",
    "topicId": "flutter-widgets-elements-rendering",
    "question": "Explain Element tree and reconciliation and how you would apply it in Widgets, Elements & Rendering.",
    "options": [
      {
        "value": "A",
        "label": "Element tree and reconciliation is important because it helps flutter compares new widget configurations with existing Elements to update only affected portions of the tree. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Nested navigation is important because it helps nested navigators maintain independent flows such as tabs. Define back-button behavior and restoration deliberately. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Hive and key-value stores is important because it helps hive-style key-value storage can be useful for local object persistence. Evaluate type adapters, encryption requirements, and package maintenance. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Memory and disposal is important because it helps dispose controllers, streams, and animation resources. Use memory snapshots to identify retained objects and unbounded caches. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Element tree and reconciliation: Flutter compares new widget configurations with existing Elements to update only affected portions of the tree.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "flutter-quiz-013",
    "topicId": "flutter-widgets-elements-rendering",
    "question": "Explain Keys and identity and how you would apply it in Widgets, Elements & Rendering.",
    "options": [
      {
        "value": "A",
        "label": "Keys and identity is important because it helps keys help Flutter match widgets across rebuilds, especially in reordered lists. Use stable ValueKey or object identity where state must follow an item. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Deep links is important because it helps deep links map external URIs to app destinations. Validate parameters and handle cold-start and already-running app cases. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Secure storage is important because it helps use platform-backed secure storage for tokens and credentials rather than ordinary preferences or a plain local database. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Jank and frame budgets is important because it helps at 60 Hz a frame has about 16.7 ms; higher refresh rates have less time. Move CPU-heavy work to isolates and reduce expensive layout/paint. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Keys and identity: Keys help Flutter match widgets across rebuilds, especially in reordered lists. Use stable ValueKey or object identity where state must follow an item.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "flutter-quiz-014",
    "topicId": "flutter-widgets-elements-rendering",
    "question": "Explain Build, layout, and paint and how you would apply it in Widgets, Elements & Rendering.",
    "options": [
      {
        "value": "A",
        "label": "Build, layout, and paint is important because it helps build creates widget descriptions, layout computes sizes and positions, and paint records drawing commands. Keep expensive work out of build methods. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Event loop and Futures is important because it helps dart's event loop schedules asynchronous callbacks. A Future completes once with a value or error and does not itself imply parallel CPU execution. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Offline cache and synchronization is important because it helps define cache freshness, write queues, conflict handling, and retry behavior. A local cache should have a clear source-of-truth policy. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "MethodChannel is important because it helps methodChannel supports request/response calls between Dart and native code. Define stable method names and serialize arguments predictably. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Build, layout, and paint: Build creates widget descriptions, layout computes sizes and positions, and paint records drawing commands. Keep expensive work out of build methods.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "flutter-quiz-015",
    "topicId": "flutter-widgets-elements-rendering",
    "question": "Explain State lifecycle and how you would apply it in Widgets, Elements & Rendering.",
    "options": [
      {
        "value": "A",
        "label": "State lifecycle is important because it helps initState runs once when State is inserted, didUpdateWidget handles changed configuration, and dispose releases controllers and subscriptions. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Streams and subscriptions is important because it helps streams emit multiple events. Cancel subscriptions when no longer needed and handle errors and completion explicitly. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "MVVM in Flutter is important because it helps widgets render state and send events; a ViewModel or state controller coordinates presentation behavior; repositories provide data. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "EventChannel is important because it helps eventChannel streams native events to Dart, such as sensor or connectivity updates. Cancel stream subscriptions to release native resources. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "State lifecycle: initState runs once when State is inserted, didUpdateWidget handles changed configuration, and dispose releases controllers and subscriptions.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "flutter-quiz-016",
    "topicId": "flutter-layouts-responsive-ui",
    "question": "Explain Constraint-based layout and how you would apply it in Layouts & Responsive UI.",
    "options": [
      {
        "value": "A",
        "label": "Constraint-based layout is important because it helps parents pass constraints down and children return sizes up. Understand bounded and unbounded constraints to diagnose layout exceptions. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "async/await error handling is important because it helps use try/catch around awaited operations and preserve meaningful error context. Avoid unawaited futures unless their lifecycle and failures are handled. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Clean Architecture boundaries is important because it helps keep domain rules independent of Flutter widgets and data-source libraries. Dependencies should point inward toward stable abstractions. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Pigeon and typed APIs is important because it helps pigeon generates type-safe messaging APIs between Dart and platform code, reducing manual channel serialization errors. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Constraint-based layout: Parents pass constraints down and children return sizes up. Understand bounded and unbounded constraints to diagnose layout exceptions.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "flutter-quiz-017",
    "topicId": "flutter-layouts-responsive-ui",
    "question": "Explain Row, Column, and Expanded and how you would apply it in Layouts & Responsive UI.",
    "options": [
      {
        "value": "A",
        "label": "Row, Column, and Expanded is important because it helps flex layouts distribute available space along an axis. Expanded takes remaining space; Flexible allows a child to use less than the available allocation. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Isolates is important because it helps isolates have separate memory and communicate through messages. Use them for CPU-heavy work that would otherwise block the UI isolate. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Repository pattern is important because it helps a repository hides whether data comes from an API, cache, or database. It centralizes synchronization and mapping decisions. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Plugin architecture is important because it helps a plugin separates a platform interface from Android/iOS implementations. Keep platform-specific details behind a consistent Dart API. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Row, Column, and Expanded: Flex layouts distribute available space along an axis. Expanded takes remaining space; Flexible allows a child to use less than the available allocation.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "flutter-quiz-018",
    "topicId": "flutter-layouts-responsive-ui",
    "question": "Explain ListView and slivers and how you would apply it in Layouts & Responsive UI.",
    "options": [
      {
        "value": "A",
        "label": "ListView and slivers is important because it helps listView lazily builds scrollable children; slivers provide composable scrolling effects for complex screens and large data sets. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "compute and isolate trade-offs is important because it helps move expensive parsing or transformations off the UI isolate when profiling shows jank. Account for message-copying and isolate startup overhead. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Use cases and domain entities is important because it helps use cases represent meaningful application actions and domain entities model business concepts. Avoid unnecessary layers for trivial features. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Permissions and lifecycle is important because it helps native integrations must respect runtime permissions and app lifecycle. Handle denied permissions, unavailable hardware, and platform-version differences. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "ListView and slivers: ListView lazily builds scrollable children; slivers provide composable scrolling effects for complex screens and large data sets.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "flutter-quiz-019",
    "topicId": "flutter-layouts-responsive-ui",
    "question": "Explain Responsive and adaptive design and how you would apply it in Layouts & Responsive UI.",
    "options": [
      {
        "value": "A",
        "label": "Responsive and adaptive design is important because it helps use available constraints and breakpoints rather than hard-coded device names. Adapt navigation and layout to window size and input mode. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "http and Dio clients is important because it helps use a configured client for base URL, timeouts, and consistent request behavior. Keep network access behind a repository or service boundary. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Dependency injection is important because it helps inject repositories and services through constructors or a DI container. Explicit dependencies make tests and replacement implementations easier. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Implicit animations is important because it helps animatedContainer and related widgets animate property changes automatically. They suit simple transitions without managing a controller. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Responsive and adaptive design: Use available constraints and breakpoints rather than hard-coded device names. Adapt navigation and layout to window size and input mode.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "flutter-quiz-020",
    "topicId": "flutter-layouts-responsive-ui",
    "question": "Explain SafeArea and MediaQuery and how you would apply it in Layouts & Responsive UI.",
    "options": [
      {
        "value": "A",
        "label": "SafeArea and MediaQuery is important because it helps safeArea avoids system intrusions; MediaQuery exposes window metrics and accessibility settings. Prefer constraints for local layout decisions. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "JSON serialization is important because it helps map JSON into typed models with generated or manual serializers. Handle absent fields, enum evolution, and malformed responses. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Unit tests is important because it helps unit tests verify a function or class in isolation. Use deterministic inputs and test both success and failure paths. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "AnimationController is important because it helps explicit animations use AnimationController and tweens for precise timing and sequencing. Dispose controllers with the owning State. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "SafeArea and MediaQuery: SafeArea avoids system intrusions; MediaQuery exposes window metrics and accessibility settings. Prefer constraints for local layout decisions.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  }
]
