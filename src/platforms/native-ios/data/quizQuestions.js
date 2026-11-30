export const nativeIosQuizQuestions = [
  {
    "id": "ios-quiz-001",
    "topicId": "ios-swift-fundamentals",
    "question": "Explain Value types vs reference types and how you would apply it in Swift Fundamentals.",
    "options": [
      {
        "value": "A",
        "label": "Value types vs reference types is important because it helps structs and enums are value types copied on assignment; classes are reference types shared through references. Prefer values for predictable state and use classes when identity or shared mutable state is required. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "UITableView and UICollectionView is important because it helps these components reuse cells to display large data sets efficiently. Configure stable identifiers, reuse cells, and update data through a data source or diffable data source. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "async/await is important because it helps async functions can suspend without blocking a thread, and await marks suspension points. Structured concurrency makes task lifetime and error propagation easier to reason about. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Use cases and domain rules is important because it helps use cases express application actions such as loading a profile or placing an order. Keep business rules independent of UIKit, SwiftUI, and persistence frameworks. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Value types vs reference types: Structs and enums are value types copied on assignment; classes are reference types shared through references. Prefer values for predictable state and use classes when identity or shared mutable state is required.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "ios-quiz-002",
    "topicId": "ios-swift-fundamentals",
    "question": "Explain Optionals and safe unwrapping and how you would apply it in Swift Fundamentals.",
    "options": [
      {
        "value": "A",
        "label": "Optionals and safe unwrapping is important because it helps an optional represents either a value or nil. Use if let, guard let, optional chaining, or nil-coalescing instead of force-unwrapping values that may be absent. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Target-action and delegates is important because it helps target-action connects control events to handlers, while delegates communicate events and decisions through protocols. Both patterns decouple UI components from their owners. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Task, TaskGroup, and cancellation is important because it helps task starts asynchronous work; task groups run child tasks concurrently with scoped lifetimes. Check cancellation and propagate it when work is no longer needed. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Dependency injection is important because it helps inject services and repositories through initializers or a composition root. This makes dependencies explicit and allows tests to supply fakes. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Optionals and safe unwrapping: An optional represents either a value or nil. Use if let, guard let, optional chaining, or nil-coalescing instead of force-unwrapping values that may be absent.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "ios-quiz-003",
    "topicId": "ios-swift-fundamentals",
    "question": "Explain Stored, computed, and lazy properties and how you would apply it in Swift Fundamentals.",
    "options": [
      {
        "value": "A",
        "label": "Stored, computed, and lazy properties is important because it helps stored properties keep state, computed properties calculate a value on access, and lazy properties defer initialization until first use. Lazy properties require careful handling when accessed concurrently. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "UINavigationController and presentation is important because it helps a navigation controller manages a stack of view controllers; modal presentation displays a flow over the current context. Choose based on the user's navigation task. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Actors and data races is important because it helps actors protect mutable state by serializing access to actor-isolated data. Await actor calls from outside the actor to cross isolation boundaries safely. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Error and state modeling is important because it helps represent loading, success, empty, and failure states explicitly. Avoid spreading loosely related Boolean flags that allow impossible UI states. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Stored, computed, and lazy properties: Stored properties keep state, computed properties calculate a value on access, and lazy properties defer initialization until first use. Lazy properties require careful handling when accessed concurrently.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "ios-quiz-004",
    "topicId": "ios-swift-fundamentals",
    "question": "Explain Closures and capture lists and how you would apply it in Swift Fundamentals.",
    "options": [
      {
        "value": "A",
        "label": "Closures and capture lists is important because it helps closures are self-contained blocks that can capture surrounding values. Capture lists such as [weak self] help avoid retain cycles when a closure is retained by an object. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Declarative UI and View is important because it helps swiftUI describes what the interface should look like for the current state. The framework reconciles view descriptions when state changes. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "MainActor and UI isolation is important because it helps mainActor isolates UI-facing state and operations to the main actor. Mark view models or methods appropriately instead of manually dispatching every update. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Publisher and Subscriber is important because it helps a Publisher emits values and completion events; a Subscriber receives them. Combine connects asynchronous streams with typed output and failure types. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Closures and capture lists: Closures are self-contained blocks that can capture surrounding values. Capture lists such as [weak self] help avoid retain cycles when a closure is retained by an object.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "ios-quiz-005",
    "topicId": "ios-swift-fundamentals",
    "question": "Explain Generics and extensions and how you would apply it in Swift Fundamentals.",
    "options": [
      {
        "value": "A",
        "label": "Generics and extensions is important because it helps generics let functions and types work with multiple types while preserving compile-time safety. Extensions add behavior to existing types without subclassing. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "@State and @Binding is important because it helps @State stores view-owned source-of-truth state; @Binding gives a child read/write access to state owned elsewhere. Keep ownership at the highest appropriate view. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "URLSession and URLRequest is important because it helps uRLSession performs data, upload, and download tasks. URLRequest carries method, headers, body, and timeout configuration for a request. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Operators and transformation is important because it helps operators such as map, filter, debounce, removeDuplicates, and flatMap transform or combine streams declaratively. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Generics and extensions: Generics let functions and types work with multiple types while preserving compile-time safety. Extensions add behavior to existing types without subclassing.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "ios-quiz-006",
    "topicId": "ios-oop-pop-protocols",
    "question": "Explain Encapsulation and access control and how you would apply it in OOP, POP & Protocols.",
    "options": [
      {
        "value": "A",
        "label": "Encapsulation and access control is important because it helps encapsulation protects implementation details. Swift access levels—private, fileprivate, internal, package, and public—control which code can access declarations. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "@StateObject, @ObservedObject, and @EnvironmentObject is important because it helps use @StateObject when a view creates and owns an observable reference model, @ObservedObject when it receives one, and @EnvironmentObject for shared injected state. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Codable decoding is important because it helps codable maps Swift models to and from external representations. Use CodingKeys and custom decoding when API field names or formats differ from the model. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Subjects and CurrentValueSubject is important because it helps passthroughSubject broadcasts new values without storing the latest value; CurrentValueSubject retains a current value and emits it to new subscribers. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Encapsulation and access control: Encapsulation protects implementation details. Swift access levels—private, fileprivate, internal, package, and public—control which code can access declarations.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "ios-quiz-007",
    "topicId": "ios-oop-pop-protocols",
    "question": "Explain Inheritance and composition and how you would apply it in OOP, POP & Protocols.",
    "options": [
      {
        "value": "A",
        "label": "Inheritance and composition is important because it helps classes can inherit implementation from one superclass, but composition builds behavior from smaller collaborating types. Prefer composition when inheritance creates tight coupling. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "View identity and composition is important because it helps swiftUI uses view identity and value descriptions to update the rendered interface. Extract reusable subviews and provide stable IDs for dynamic collections. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "HTTP status and error handling is important because it helps a successful transport does not guarantee a successful HTTP response. Validate HTTPURLResponse status codes and distinguish transport, server, decoding, and domain errors. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Schedulers and receive(on:) is important because it helps subscribe(on:) controls where subscription work begins, while receive(on:) controls where downstream values are delivered. Use the main queue for UI updates. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Inheritance and composition: Classes can inherit implementation from one superclass, but composition builds behavior from smaller collaborating types. Prefer composition when inheritance creates tight coupling.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "ios-quiz-008",
    "topicId": "ios-oop-pop-protocols",
    "question": "Explain Protocol conformance and how you would apply it in OOP, POP & Protocols.",
    "options": [
      {
        "value": "A",
        "label": "Protocol conformance is important because it helps a protocol defines required properties and methods. Types adopt it and provide implementations, enabling abstractions without requiring a shared class hierarchy. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "NavigationStack and data-driven navigation is important because it helps navigationStack supports stack navigation driven by path state. Typed destinations and route models make navigation testable and easier to deep-link. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "async URLSession requests is important because it helps use URLSession.data(for:) with async/await to perform requests without blocking. Decode the response and propagate typed errors to the presentation layer. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "AnyCancellable and memory is important because it helps store cancellables for the lifetime of the subscription. Be careful when a stored subscription closure strongly captures its owner and creates a retain cycle. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Protocol conformance: A protocol defines required properties and methods. Types adopt it and provide implementations, enabling abstractions without requiring a shared class hierarchy.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "ios-quiz-009",
    "topicId": "ios-oop-pop-protocols",
    "question": "Explain Protocol extensions and default implementations and how you would apply it in OOP, POP & Protocols.",
    "options": [
      {
        "value": "A",
        "label": "Protocol extensions and default implementations is important because it helps protocol extensions provide shared behavior and default implementations. They are useful for reusable capabilities, but protocol requirements should be declared explicitly when dynamic dispatch is expected. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "loadView and viewDidLoad is important because it helps loadView creates the controller's view hierarchy; viewDidLoad runs after the view is loaded and is suitable for one-time setup. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Retries, timeouts, and authentication is important because it helps set sensible timeouts, retry only safe/idempotent operations with backoff, and attach credentials securely. Avoid retry loops for validation or authorization failures. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "XCTest unit test structure is important because it helps a test method follows arrange, act, and assert. Keep each test focused on one behavior and use descriptive names for expected outcomes. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Protocol extensions and default implementations: Protocol extensions provide shared behavior and default implementations. They are useful for reusable capabilities, but protocol requirements should be declared explicitly when dynamic dispatch is expected.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "ios-quiz-010",
    "topicId": "ios-oop-pop-protocols",
    "question": "Explain Polymorphism and dependency inversion and how you would apply it in OOP, POP & Protocols.",
    "options": [
      {
        "value": "A",
        "label": "Polymorphism and dependency inversion is important because it helps protocols allow different concrete types to be used through one abstraction. Injecting protocol dependencies makes components replaceable and easier to unit test. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Appearance callbacks is important because it helps viewWillAppear and viewDidAppear run as a view is about to appear and after it appears; corresponding disappearance callbacks support visibility-related work. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Core Data stack is important because it helps core Data manages an object graph and persistence through an NSPersistentContainer, managed object context, and persistent store. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Testing async code is important because it helps use async test methods or expectations to wait for asynchronous work. Avoid arbitrary sleeps; control dependencies so tests finish deterministically. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Polymorphism and dependency inversion: Protocols allow different concrete types to be used through one abstraction. Injecting protocol dependencies makes components replaceable and easier to unit test.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "ios-quiz-011",
    "topicId": "ios-memory-management-arc",
    "question": "Explain How ARC works and how you would apply it in Memory Management – ARC.",
    "options": [
      {
        "value": "A",
        "label": "How ARC works is important because it helps automatic Reference Counting tracks strong references to class instances. When the strong reference count reaches zero, Swift deallocates the instance. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Layout lifecycle is important because it helps viewWillLayoutSubviews and viewDidLayoutSubviews are called around layout passes. Avoid repeatedly creating constraints or starting expensive work in layout callbacks. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Managed object contexts is important because it helps a context tracks changes to managed objects. Keep context use on its queue and pass object IDs—not managed objects—between contexts or queues. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Mocks, stubs, and fakes is important because it helps a stub returns prepared data, a mock verifies interactions, and a fake provides a lightweight working implementation. Prefer dependency injection over global test hooks. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "How ARC works: Automatic Reference Counting tracks strong references to class instances. When the strong reference count reaches zero, Swift deallocates the instance.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "ios-quiz-012",
    "topicId": "ios-memory-management-arc",
    "question": "Explain Strong reference cycles and how you would apply it in Memory Management – ARC.",
    "options": [
      {
        "value": "A",
        "label": "Strong reference cycles is important because it helps a retain cycle occurs when objects strongly retain each other, preventing their reference counts from reaching zero. Break cycles with weak or unowned references where ownership permits. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Child view controller containment is important because it helps containment lets a parent controller manage child controllers while preserving lifecycle and appearance forwarding. Use the documented addChild/didMove sequence. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Relationships and fetch requests is important because it helps model relationships and inverse relationships to represent connected entities. Use NSFetchRequest predicates and sort descriptors to retrieve relevant records. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "XCUITest user journeys is important because it helps xCUITest launches the app and interacts with accessibility elements. Use stable accessibility identifiers and assert visible behavior rather than implementation details. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Strong reference cycles: A retain cycle occurs when objects strongly retain each other, preventing their reference counts from reaching zero. Break cycles with weak or unowned references where ownership permits.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "ios-quiz-013",
    "topicId": "ios-memory-management-arc",
    "question": "Explain Weak vs unowned references and how you would apply it in Memory Management – ARC.",
    "options": [
      {
        "value": "A",
        "label": "Weak vs unowned references is important because it helps a weak reference does not keep an object alive and becomes nil when the object deallocates, so it must be optional. An unowned reference assumes the referenced object outlives the holder. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Lifecycle-safe resource management is important because it helps start visible-only work when appropriate and stop observers, timers, or animations when no longer needed. Do not assume viewDidLoad runs every time a screen appears. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Saving and background work is important because it helps save a context to persist changes and use background contexts for heavier work. Merge changes into the UI context using a deliberate merge policy. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Test plans and CI is important because it helps organize test configurations and schemes, run tests on supported simulator destinations, and keep flaky tests isolated and investigated. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Weak vs unowned references: A weak reference does not keep an object alive and becomes nil when the object deallocates, so it must be optional. An unowned reference assumes the referenced object outlives the holder.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "ios-quiz-014",
    "topicId": "ios-memory-management-arc",
    "question": "Explain Closure capture and self and how you would apply it in Memory Management – ARC.",
    "options": [
      {
        "value": "A",
        "label": "Closure capture and self is important because it helps a stored or escaping closure can strongly capture self and create a cycle. Use [weak self] when the closure may outlive the object and handle self becoming nil. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "DispatchQueue and GCD is important because it helps grand Central Dispatch schedules work on serial or concurrent queues. Use background queues for CPU or blocking work and return UI updates to the main queue. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Migration and storage choices is important because it helps use lightweight migration when model changes are compatible; plan custom migrations for complex changes. Choose UserDefaults for small preferences, files for documents, and databases for structured data. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Instruments and Time Profiler is important because it helps time Profiler samples CPU usage to identify expensive functions. Profile representative user flows on realistic devices rather than optimizing by guesswork. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Closure capture and self: A stored or escaping closure can strongly capture self and create a cycle. Use [weak self] when the closure may outlive the object and handle self becoming nil.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "ios-quiz-015",
    "topicId": "ios-memory-management-arc",
    "question": "Explain Finding memory leaks and how you would apply it in Memory Management – ARC.",
    "options": [
      {
        "value": "A",
        "label": "Finding memory leaks is important because it helps use Xcode's memory graph debugger, Instruments Allocations and Leaks, and deinit logging to locate objects that remain alive unexpectedly. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "async/await is important because it helps async functions can suspend without blocking a thread, and await marks suspension points. Structured concurrency makes task lifetime and error propagation easier to reason about. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "MVVM responsibilities is important because it helps the View renders state and forwards user actions; the ViewModel prepares presentation state and coordinates use cases; the Model represents domain or data. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Memory and allocations is important because it helps allocations tracks object and memory growth; Leaks identifies unreachable retained allocations. Compare snapshots and investigate long-lived objects. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Finding memory leaks: Use Xcode's memory graph debugger, Instruments Allocations and Leaks, and deinit logging to locate objects that remain alive unexpectedly.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "ios-quiz-016",
    "topicId": "ios-uikit-fundamentals",
    "question": "Explain UIView and view hierarchy and how you would apply it in UIKit Fundamentals.",
    "options": [
      {
        "value": "A",
        "label": "UIView and view hierarchy is important because it helps uIKit screens are built from UIViews arranged in a hierarchy. Parent views manage layout and coordinate space for their child views. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Task, TaskGroup, and cancellation is important because it helps task starts asynchronous work; task groups run child tasks concurrently with scoped lifetimes. Check cancellation and propagate it when work is no longer needed. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Repository abstraction is important because it helps a repository hides whether data comes from a remote API, database, or cache. Consumers depend on a protocol rather than a specific storage implementation. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Main-thread responsiveness is important because it helps keep expensive parsing, image processing, and database work off the main actor when safe. Deliver UI state changes on the main actor. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "UIView and view hierarchy: UIKit screens are built from UIViews arranged in a hierarchy. Parent views manage layout and coordinate space for their child views.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "ios-quiz-017",
    "topicId": "ios-uikit-fundamentals",
    "question": "Explain Auto Layout constraints and how you would apply it in UIKit Fundamentals.",
    "options": [
      {
        "value": "A",
        "label": "Auto Layout constraints is important because it helps auto Layout solves constraints describing relationships between views. Use anchors or NSLayoutConstraint and avoid conflicting or ambiguous constraints. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Actors and data races is important because it helps actors protect mutable state by serializing access to actor-isolated data. Await actor calls from outside the actor to cross isolation boundaries safely. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Use cases and domain rules is important because it helps use cases express application actions such as loading a profile or placing an order. Keep business rules independent of UIKit, SwiftUI, and persistence frameworks. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "SwiftUI and UIKit rendering is important because it helps reduce unnecessary work in body and layout paths, use stable identity for lists, and avoid repeated expensive calculations during rendering. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Auto Layout constraints: Auto Layout solves constraints describing relationships between views. Use anchors or NSLayoutConstraint and avoid conflicting or ambiguous constraints.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "ios-quiz-018",
    "topicId": "ios-uikit-fundamentals",
    "question": "Explain UITableView and UICollectionView and how you would apply it in UIKit Fundamentals.",
    "options": [
      {
        "value": "A",
        "label": "UITableView and UICollectionView is important because it helps these components reuse cells to display large data sets efficiently. Configure stable identifiers, reuse cells, and update data through a data source or diffable data source. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "MainActor and UI isolation is important because it helps mainActor isolates UI-facing state and operations to the main actor. Mark view models or methods appropriately instead of manually dispatching every update. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Dependency injection is important because it helps inject services and repositories through initializers or a composition root. This makes dependencies explicit and allows tests to supply fakes. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Crash and hang diagnosis is important because it helps use crash reports, exception breakpoints, signposts, and device logs. Reproduce with symbols and correlate the failure with recent changes and runtime conditions. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "UITableView and UICollectionView: These components reuse cells to display large data sets efficiently. Configure stable identifiers, reuse cells, and update data through a data source or diffable data source.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "ios-quiz-019",
    "topicId": "ios-uikit-fundamentals",
    "question": "Explain Target-action and delegates and how you would apply it in UIKit Fundamentals.",
    "options": [
      {
        "value": "A",
        "label": "Target-action and delegates is important because it helps target-action connects control events to handlers, while delegates communicate events and decisions through protocols. Both patterns decouple UI components from their owners. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "URLSession and URLRequest is important because it helps uRLSession performs data, upload, and download tasks. URLRequest carries method, headers, body, and timeout configuration for a request. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Error and state modeling is important because it helps represent loading, success, empty, and failure states explicitly. Avoid spreading loosely related Boolean flags that allow impossible UI states. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Keychain storage is important because it helps keychain stores small secrets such as tokens and credentials using OS-managed access controls. Do not store secrets in UserDefaults or source code. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Target-action and delegates: Target-action connects control events to handlers, while delegates communicate events and decisions through protocols. Both patterns decouple UI components from their owners.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  },
  {
    "id": "ios-quiz-020",
    "topicId": "ios-uikit-fundamentals",
    "question": "Explain UINavigationController and presentation and how you would apply it in UIKit Fundamentals.",
    "options": [
      {
        "value": "A",
        "label": "UINavigationController and presentation is important because it helps a navigation controller manages a stack of view controllers; modal presentation displays a flow over the current context. Choose based on the user's navigation task. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "B",
        "label": "Codable decoding is important because it helps codable maps Swift models to and from external representations. Use CodingKeys and custom decoding when API field names or formats differ from the model. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "C",
        "label": "Publisher and Subscriber is important because it helps a Publisher emits values and completion events; a Subscriber receives them. Combine connects asynchronous streams with typed output and failure types. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      },
      {
        "value": "D",
        "label": "Data Protection and file protection is important because it helps use file protection classes and appropriate access controls for sensitive files. Minimize retained personal data and define its lifecycle. I would apply it with clear ownership, explicit error handling, and tests for the expected behavior."
      }
    ],
    "correctAnswer": "A",
    "explanation": "UINavigationController and presentation: A navigation controller manages a stack of view controllers; modal presentation displays a flow over the current context. Choose based on the user's navigation task.\n\nIn an interview, connect the concept to a concrete feature, describe the ownership or data flow, and mention the trade-off you would monitor in production. For example, explain how this choice affects reliability, testability, performance, or maintainability in a real mobile application."
  }
]
