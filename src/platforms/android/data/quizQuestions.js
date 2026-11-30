export const androidQuizQuestions = [
  {
    "id": "android-quiz-001",
    "topicId": "android-kotlin-fundamentals",
    "question": "Explain Null safety and how you would apply it in Kotlin Fundamentals.",
    "options": [
      {
        "value": "A",
        "label": "Null safety is important because it helps kotlin distinguishes nullable and non-nullable types. Use safe calls, Elvis expressions, and explicit validation rather than unsafe !! assertions. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Configuration changes is important because it helps rotation and other configuration changes may recreate an activity. Store durable UI state in ViewModel and save small transient state when required. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Arguments and type safety is important because it helps pass only necessary identifiers or small values between destinations. Prefer type-safe route/argument APIs where supported and validate external input. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Room migrations is important because it helps version the database schema and provide migrations that preserve user data. Test migration paths from realistic older schemas. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Null safety: Kotlin distinguishes nullable and non-nullable types. Use safe calls, Elvis expressions, and explicit validation rather than unsafe !! assertions.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "android-quiz-002",
    "topicId": "android-kotlin-fundamentals",
    "question": "Explain val, var, and type inference and how you would apply it in Kotlin Fundamentals.",
    "options": [
      {
        "value": "A",
        "label": "val, var, and type inference is important because it helps use val for read-only references and var only when reassignment is required. Type inference keeps declarations concise while the compiler still enforces static types. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Process death and saved state is important because it helps the system may kill a background process. Persist essential state through saved-state mechanisms or durable storage rather than relying on in-memory objects. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Back stack behavior is important because it helps the back stack determines return navigation. Use popUpTo, inclusive behavior, and singleTop intentionally to prevent duplicate destinations. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "DataStore preferences is important because it helps dataStore is suited to small preference or typed settings data, not relational queries. Expose values as Flow and update atomically. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "val, var, and type inference: Use val for read-only references and var only when reassignment is required. Type inference keeps declarations concise while the compiler still enforces static types.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "android-quiz-003",
    "topicId": "android-kotlin-fundamentals",
    "question": "Explain Data and sealed classes and how you would apply it in Kotlin Fundamentals.",
    "options": [
      {
        "value": "A",
        "label": "Data and sealed classes is important because it helps data classes generate value-oriented methods; sealed hierarchies model a closed set of states such as Loading, Success, and Error. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Lifecycle-aware work is important because it helps use lifecycle-aware APIs and repeatOnLifecycle to collect flows only while the UI is active. Release listeners and resources at the correct lifecycle boundary. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Deep links and App Links is important because it helps deep links route external URIs into app destinations. Verified Android App Links associate a domain with the app using Digital Asset Links. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Offline-first repository is important because it helps read from local storage as the source of truth and synchronize remote changes through a repository. Define conflict and retry behavior. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Data and sealed classes: Data classes generate value-oriented methods; sealed hierarchies model a closed set of states such as Loading, Success, and Error.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "android-quiz-004",
    "topicId": "android-kotlin-fundamentals",
    "question": "Explain Higher-order functions and lambdas and how you would apply it in Kotlin Fundamentals.",
    "options": [
      {
        "value": "A",
        "label": "Higher-order functions and lambdas is important because it helps functions can accept or return functions. Lambdas power collection operators, callbacks, and concise asynchronous composition. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Composable functions is important because it helps composable functions describe UI from state and can call other composables. Keep them side-effect free and move business logic to state holders. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Nested navigation is important because it helps nested graphs organize feature flows and scope navigation state. Separate independent top-level destinations when each needs its own back stack. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "MVVM responsibilities is important because it helps view observes UI state and sends events; ViewModel coordinates presentation logic; repositories provide data to use cases or domain logic. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Higher-order functions and lambdas: Functions can accept or return functions. Lambdas power collection operators, callbacks, and concise asynchronous composition.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "android-quiz-005",
    "topicId": "android-kotlin-fundamentals",
    "question": "Explain Coroutines basics and how you would apply it in Kotlin Fundamentals.",
    "options": [
      {
        "value": "A",
        "label": "Coroutines basics is important because it helps coroutines suspend without blocking threads. Structured scopes and dispatchers define lifetime and execution context for asynchronous work. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "State and remember is important because it helps remember retains values across recompositions; rememberSaveable can restore supported state after recreation. Hoist state when multiple composables need to share it. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Coroutine scopes and structured concurrency is important because it helps a coroutine should belong to a scope whose lifetime matches its work. Child coroutines are cancelled with their parent, preventing orphaned tasks. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Clean Architecture layers is important because it helps presentation, domain, and data layers have explicit dependencies. Domain rules should not depend on Android framework classes. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Coroutines basics: Coroutines suspend without blocking threads. Structured scopes and dispatchers define lifetime and execution context for asynchronous work.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "android-quiz-006",
    "topicId": "android-oop-interfaces-design-patterns",
    "question": "Explain Classes and inheritance and how you would apply it in OOP, Interfaces & Design Patterns.",
    "options": [
      {
        "value": "A",
        "label": "Classes and inheritance is important because it helps kotlin classes are final by default; mark classes open when inheritance is intended. Prefer composition when behavior can be delegated. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Recomposition and stability is important because it helps compose recomposes affected scopes when observed state changes. Stable parameters and immutable models help the runtime skip unnecessary work. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Dispatchers is important because it helps dispatchers.Main is for UI work, IO for blocking I/O, and Default for CPU-intensive work. Avoid switching dispatchers unnecessarily. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Repository and use case is important because it helps repositories abstract data sources; use cases represent meaningful business operations. Avoid adding one-use wrappers that provide no boundary or rule. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Classes and inheritance: Kotlin classes are final by default; mark classes open when inheritance is intended. Prefer composition when behavior can be delegated.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "android-quiz-007",
    "topicId": "android-oop-interfaces-design-patterns",
    "question": "Explain Interfaces and delegation and how you would apply it in OOP, Interfaces & Design Patterns.",
    "options": [
      {
        "value": "A",
        "label": "Interfaces and delegation is important because it helps interfaces define contracts and may provide default implementations. Kotlin delegation can forward behavior to another object. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Modifiers and layouts is important because it helps modifiers configure behavior and appearance such as padding, size, click, and semantics. Modifier order matters because each modifier wraps the next. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Cancellation and exception handling is important because it helps cancellation is cooperative; use suspending functions or check cancellation in long loops. Handle expected failures at a clear boundary. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Hilt dependency injection is important because it helps hilt generates dependency wiring using modules, bindings, and scopes. Choose scopes that match component lifetimes and avoid leaking Activity references. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Interfaces and delegation: Interfaces define contracts and may provide default implementations. Kotlin delegation can forward behavior to another object.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "android-quiz-008",
    "topicId": "android-oop-interfaces-design-patterns",
    "question": "Explain Visibility and encapsulation and how you would apply it in OOP, Interfaces & Design Patterns.",
    "options": [
      {
        "value": "A",
        "label": "Visibility and encapsulation is important because it helps private, protected, internal, and public control visibility. Keep mutable implementation details private and expose narrow APIs. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "LazyColumn and keys is important because it helps lazyColumn composes visible list items on demand. Provide stable keys so item state remains associated with the correct data when the list changes. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Flow and StateFlow is important because it helps flow represents asynchronous streams; StateFlow holds a current value and emits updates to collectors. Collect UI state lifecycle-aware. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "UI state and unidirectional flow is important because it helps represent screen state as immutable data and send user actions to a state holder. This makes rendering predictable and tests easier. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Visibility and encapsulation: private, protected, internal, and public control visibility. Keep mutable implementation details private and expose narrow APIs.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "android-quiz-009",
    "topicId": "android-oop-interfaces-design-patterns",
    "question": "Explain Dependency inversion and how you would apply it in OOP, Interfaces & Design Patterns.",
    "options": [
      {
        "value": "A",
        "label": "Dependency inversion is important because it helps high-level features should depend on abstractions rather than concrete database or network classes. Constructor injection makes dependencies replaceable. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "View hierarchy and layout is important because it helps android Views form a tree measured and laid out by parent containers. Choose layouts that express relationships without deeply nested hierarchies. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "SharedFlow and hot streams is important because it helps sharedFlow broadcasts events to multiple collectors with configurable replay and buffering. Choose replay carefully so one-time events are not unexpectedly repeated. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "JUnit unit tests is important because it helps use JUnit assertions to verify deterministic functions and business rules. Keep tests independent and avoid relying on execution order. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Dependency inversion: High-level features should depend on abstractions rather than concrete database or network classes. Constructor injection makes dependencies replaceable.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "android-quiz-010",
    "topicId": "android-oop-interfaces-design-patterns",
    "question": "Explain Common patterns and how you would apply it in OOP, Interfaces & Design Patterns.",
    "options": [
      {
        "value": "A",
        "label": "Common patterns is important because it helps repository, Observer, Factory, Adapter, and Strategy patterns solve recurring design problems; choose patterns only when they clarify responsibilities. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "ConstraintLayout is important because it helps constraintLayout positions views through constraints to other views or parent edges. Avoid contradictory constraints and use chains or guidelines for repeated patterns. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Retrofit and service interfaces is important because it helps retrofit maps annotated service methods to HTTP requests and converts responses. Keep API interfaces behind repository boundaries. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Coroutine and Flow testing is important because it helps use test dispatchers and controlled schedulers to make coroutine execution deterministic. Assert Flow emissions with a test collector. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Common patterns: Repository, Observer, Factory, Adapter, and Strategy patterns solve recurring design problems; choose patterns only when they clarify responsibilities.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "android-quiz-011",
    "topicId": "android-android-sdk-app-components",
    "question": "Explain Activity and application components and how you would apply it in Android SDK & App Components.",
    "options": [
      {
        "value": "A",
        "label": "Activity and application components is important because it helps activities represent UI entry points; services perform ongoing work, broadcast receivers react to broadcasts, and content providers expose structured data. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "RecyclerView and ViewHolder is important because it helps recyclerView reuses item views through ViewHolder and LayoutManager. DiffUtil or ListAdapter calculates changes efficiently between data sets. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "OkHttp interceptors is important because it helps interceptors can add headers, log sanitized metadata, and implement cross-cutting request behavior. Never log credentials or sensitive payloads. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Mocking and fakes is important because it helps use fakes for simple in-memory dependencies and mocks when interaction verification matters. Prefer testing behavior over implementation details. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Activity and application components: Activities represent UI entry points; services perform ongoing work, broadcast receivers react to broadcasts, and content providers expose structured data.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "android-quiz-012",
    "topicId": "android-android-sdk-app-components",
    "question": "Explain AndroidManifest.xml and how you would apply it in Android SDK & App Components.",
    "options": [
      {
        "value": "A",
        "label": "AndroidManifest.xml is important because it helps the manifest declares components, permissions, intent filters, and app metadata. Components that must be externally reachable need deliberate exported settings. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "ViewBinding is important because it helps viewBinding generates type-safe references to XML views and avoids many findViewById mistakes. Clear fragment binding references in onDestroyView. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Serialization and DTOs is important because it helps serialize network DTOs separately from domain models when API shape should not leak through the app. Handle missing or evolving fields safely. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Espresso UI tests is important because it helps espresso synchronizes with the UI thread and interacts with Views. Use stable matchers and avoid arbitrary sleeps. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "AndroidManifest.xml: The manifest declares components, permissions, intent filters, and app metadata. Components that must be externally reachable need deliberate exported settings.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "android-quiz-013",
    "topicId": "android-android-sdk-app-components",
    "question": "Explain Context types and how you would apply it in Android SDK & App Components.",
    "options": [
      {
        "value": "A",
        "label": "Context types is important because it helps context provides access to resources and system services. Use application context for long-lived non-UI objects and an Activity context when UI theming or lifecycle ownership is needed. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Custom views and touch is important because it helps custom views draw in onDraw and may handle touch through onTouchEvent. Avoid allocations in drawing paths and respect accessibility semantics. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "HTTP errors and Result modeling is important because it helps distinguish connectivity, timeout, HTTP status, and parsing failures. Convert low-level errors into stable domain or UI states. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Compose UI testing is important because it helps compose tests query the semantics tree, perform actions, and assert UI state. Add meaningful semantics and test user-visible behavior. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Context types: Context provides access to resources and system services. Use application context for long-lived non-UI objects and an Activity context when UI theming or lifecycle ownership is needed.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "android-quiz-014",
    "topicId": "android-android-sdk-app-components",
    "question": "Explain Resources and configuration and how you would apply it in Android SDK & App Components.",
    "options": [
      {
        "value": "A",
        "label": "Resources and configuration is important because it helps resources separate strings, dimensions, images, and layouts from code. Qualifiers support configuration-specific assets such as locale, density, and screen size. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Navigation graph is important because it helps a navigation graph defines destinations and actions. Keep navigation ownership clear and avoid scattering route strings across unrelated features. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Caching and retry policies is important because it helps use cache headers and local persistence intentionally. Retry transient idempotent requests with bounded backoff, not every failure. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Android Studio Profiler is important because it helps cPU, memory, network, and energy profilers reveal bottlenecks. Measure representative flows on physical devices. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Resources and configuration: Resources separate strings, dimensions, images, and layouts from code. Qualifiers support configuration-specific assets such as locale, density, and screen size.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "android-quiz-015",
    "topicId": "android-android-sdk-app-components",
    "question": "Explain Intents and app navigation and how you would apply it in Android SDK & App Components.",
    "options": [
      {
        "value": "A",
        "label": "Intents and app navigation is important because it helps explicit intents target a component; implicit intents describe an action for another app or component to handle. Validate incoming extras and deep links. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Arguments and type safety is important because it helps pass only necessary identifiers or small values between destinations. Prefer type-safe route/argument APIs where supported and validate external input. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Room entities and DAOs is important because it helps entities define persisted tables and DAOs describe queries and mutations. Use compile-time query validation and suspend/Flow APIs. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "ANRs and main thread is important because it helps an Application Not Responding event occurs when the main thread is blocked too long. Move blocking work off main and investigate traces. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Intents and app navigation: Explicit intents target a component; implicit intents describe an action for another app or component to handle. Validate incoming extras and deep links.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "android-quiz-016",
    "topicId": "android-activity-fragment-lifecycle",
    "question": "Explain Activity lifecycle and how you would apply it in Activity & Fragment Lifecycle.",
    "options": [
      {
        "value": "A",
        "label": "Activity lifecycle is important because it helps onCreate initializes the activity, onStart makes it visible, onResume makes it interactive, and pause/stop/destroy represent transitions away from foreground use. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Back stack behavior is important because it helps the back stack determines return navigation. Use popUpTo, inclusive behavior, and singleTop intentionally to prevent duplicate destinations. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Relations and transactions is important because it helps model one-to-many and many-to-many relationships explicitly. Use transactions when multiple writes must succeed or fail together. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Compose performance is important because it helps avoid unstable or frequently recreated inputs, use lazy lists for large collections, and measure recomposition rather than guessing. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Activity lifecycle: onCreate initializes the activity, onStart makes it visible, onResume makes it interactive, and pause/stop/destroy represent transitions away from foreground use.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "android-quiz-017",
    "topicId": "android-activity-fragment-lifecycle",
    "question": "Explain Fragment lifecycle and how you would apply it in Activity & Fragment Lifecycle.",
    "options": [
      {
        "value": "A",
        "label": "Fragment lifecycle is important because it helps fragments have their own lifecycle and a separate view lifecycle. Observe UI state with viewLifecycleOwner to avoid updating a destroyed view. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Deep links and App Links is important because it helps deep links route external URIs into app destinations. Verified Android App Links associate a domain with the app using Digital Asset Links. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Room migrations is important because it helps version the database schema and provide migrations that preserve user data. Test migration paths from realistic older schemas. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Memory leaks is important because it helps common leaks include long-lived references to Activities, listeners, and callbacks. Use heap dumps and LeakCanary to identify retained objects. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Fragment lifecycle: Fragments have their own lifecycle and a separate view lifecycle. Observe UI state with viewLifecycleOwner to avoid updating a destroyed view.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "android-quiz-018",
    "topicId": "android-activity-fragment-lifecycle",
    "question": "Explain Configuration changes and how you would apply it in Activity & Fragment Lifecycle.",
    "options": [
      {
        "value": "A",
        "label": "Configuration changes is important because it helps rotation and other configuration changes may recreate an activity. Store durable UI state in ViewModel and save small transient state when required. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Nested navigation is important because it helps nested graphs organize feature flows and scope navigation state. Separate independent top-level destinations when each needs its own back stack. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "DataStore preferences is important because it helps dataStore is suited to small preference or typed settings data, not relational queries. Expose values as Flow and update atomically. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Baseline Profiles and startup is important because it helps baseline Profiles precompile important code paths to improve startup and runtime performance. Track cold and warm startup metrics. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Configuration changes: Rotation and other configuration changes may recreate an activity. Store durable UI state in ViewModel and save small transient state when required.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "android-quiz-019",
    "topicId": "android-activity-fragment-lifecycle",
    "question": "Explain Process death and saved state and how you would apply it in Activity & Fragment Lifecycle.",
    "options": [
      {
        "value": "A",
        "label": "Process death and saved state is important because it helps the system may kill a background process. Persist essential state through saved-state mechanisms or durable storage rather than relying on in-memory objects. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Coroutine scopes and structured concurrency is important because it helps a coroutine should belong to a scope whose lifetime matches its work. Child coroutines are cancelled with their parent, preventing orphaned tasks. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Offline-first repository is important because it helps read from local storage as the source of truth and synchronize remote changes through a repository. Define conflict and retry behavior. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Android Keystore is important because it helps keystore protects cryptographic keys with hardware-backed support where available. Store key material in Keystore and use it to encrypt sensitive data. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Process death and saved state: The system may kill a background process. Persist essential state through saved-state mechanisms or durable storage rather than relying on in-memory objects.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "android-quiz-020",
    "topicId": "android-activity-fragment-lifecycle",
    "question": "Explain Lifecycle-aware work and how you would apply it in Activity & Fragment Lifecycle.",
    "options": [
      {
        "value": "A",
        "label": "Lifecycle-aware work is important because it helps use lifecycle-aware APIs and repeatOnLifecycle to collect flows only while the UI is active. Release listeners and resources at the correct lifecycle boundary. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Dispatchers is important because it helps dispatchers.Main is for UI work, IO for blocking I/O, and Default for CPU-intensive work. Avoid switching dispatchers unnecessarily. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "MVVM responsibilities is important because it helps view observes UI state and sends events; ViewModel coordinates presentation logic; repositories provide data to use cases or domain logic. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Encrypted preferences and tokens is important because it helps protect tokens using a vetted encrypted storage design backed by Keystore. Avoid plain SharedPreferences for secrets. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Lifecycle-aware work: Use lifecycle-aware APIs and repeatOnLifecycle to collect flows only while the UI is active. Release listeners and resources at the correct lifecycle boundary.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  }
]
