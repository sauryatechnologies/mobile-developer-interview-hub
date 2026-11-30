export const reactNativeQuestions = [
  // ==========================================
  // 1. REACT HOOKS IN DEPTH (rn-001 to rn-005)
  // ==========================================
  {
    id: "rn-001",
    topicId: "rn-hooks-in-depth",
    difficulty: "beginner",
    question:
      "How does useEffect work, and how do its dependency array and cleanup function behave?",
    answer:
      "useEffect runs side effects after rendering commits. With no dependency array it runs after every render, with [] it runs once on mount, and with [a, b] it runs on mount and whenever a or b changes. The returned cleanup function runs before re-running the effect and when the component unmounts.",
    code: `useEffect(() => {\n  const timer = setInterval(() => console.log('tick'), 1000);\n  return () => clearInterval(timer);\n}, []);`,
    interviewAnswer:
      "useEffect synchronizes components with external systems like timers, subscriptions, and APIs. Its dependencies control re-execution, and its cleanup prevents leaks and stale listeners.",
    reactNativeRelevance:
      "Essential for AppState listeners, keyboard listeners, subscriptions, and cleaning up resources on screen unmount.",
  },
  {
    id: "rn-002",
    topicId: "rn-hooks-in-depth",
    difficulty: "intermediate",
    question: "What is the difference between useMemo and useCallback?",
    answer:
      "useMemo caches the computed result of a function until dependencies change, whereas useCallback caches the function reference itself until dependencies change. Both are performance optimizations and should be applied where profiling or child memoization justifies them.",
    code: `const expensiveTotal = useMemo(() => items.reduce((sum, x) => sum + x.price, 0), [items]);\nconst handleSelect = useCallback((id) => setSelectedId(id), []);`,
    interviewAnswer:
      "useMemo memoizes a calculated value, while useCallback memoizes a function reference so memoized children or effect dependencies do not change unnecessarily.",
    reactNativeRelevance:
      "Helps avoid unnecessary list row re-renders and expensive filtering or sorting on mobile screens.",
  },
  {
    id: "rn-003",
    topicId: "rn-hooks-in-depth",
    difficulty: "intermediate",
    question: "What is useRef, and how does it differ from useState?",
    answer:
      "useRef returns a mutable object ({ current }) that persists across renders without triggering a re-render when current changes. useState schedules a re-render when updated and holds state that should be reflected in the UI.",
    code: `const inputRef = useRef(null);\nreturn <TextInput ref={inputRef} />;`,
    interviewAnswer:
      "useRef holds mutable values or component references across renders without causing re-renders, making it ideal for input focus, scroll methods, timers, and latest mutable values.",
    reactNativeRelevance:
      "Commonly used to focus TextInput fields, scroll lists/scrollviews, and track timers or previous values.",
  },
  {
    id: "rn-004",
    topicId: "rn-hooks-in-depth",
    difficulty: "intermediate",
    question: "What are stale closures in Hooks, and how do you fix them?",
    answer:
      "A stale closure happens when a callback or effect captures state or props from an older render. Fix it by keeping dependencies accurate, using functional state updates (prev => prev + 1), or storing the latest value in a ref for long-lived callbacks.",
    code: `setCount(prev => prev + 1);`,
    interviewAnswer:
      "Stale closures occur when closures read outdated state snapshots. I fix them with accurate dependency arrays, functional state updaters, or refs when a listener cannot re-subscribe.",
    reactNativeRelevance:
      "Prevents subtle bugs in timers, polling, debounced handlers, and native event listeners.",
  },
  {
    id: "rn-005",
    topicId: "rn-hooks-in-depth",
    difficulty: "intermediate",
    question:
      "When should you create a custom Hook, and what rules must it follow?",
    answer:
      "Create a custom Hook to extract and reuse stateful logic across components without duplicating code. It must start with 'use' and follow the Rules of Hooks (called only at top level of Hooks or components). Each call gets its own independent state.",
    code: `function useToggle(initial = false) {\n  const [value, setValue] = useState(initial);\n  const toggle = useCallback(() => setValue(v => !v), []);\n  return [value, toggle];\n}`,
    interviewAnswer:
      "Custom Hooks share stateful logic cleanly across screens while keeping UI components focused on rendering; each caller gets isolated Hook state.",
    reactNativeRelevance:
      "Great for encapsulating network status, debounced search, form fields, and modal/toggle state.",
  },

  // ==========================================
  // 2. REACT NAVIGATION & DEEP LINKING (rn-006 to rn-010)
  // ==========================================
  {
    id: "rn-006",
    topicId: "rn-navigation-deep-linking",
    difficulty: "beginner",
    question:
      "How do Stack, Tab, and Drawer navigators differ in React Navigation?",
    answer:
      "Stack manages push/pop screen history (like a deck of cards), Tab switches between top-level sections via a tab bar, and Drawer reveals a slide-out navigation menu. They are frequently nested together in real apps.",
    code: `<Tab.Navigator>\n  <Tab.Screen name="Home" component={HomeStack} />\n  <Tab.Screen name="Profile" component={ProfileScreen} />\n</Tab.Navigator>`,
    interviewAnswer:
      "I use Stack for hierarchical flows and detail screens, Tab for primary top-level destinations, and Drawer for secondary or account navigation, nesting them as needed.",
    reactNativeRelevance:
      "Matches standard iOS and Android navigation patterns while keeping route state organized.",
  },
  {
    id: "rn-007",
    topicId: "rn-navigation-deep-linking",
    difficulty: "beginner",
    question:
      "How do you pass and read parameters between screens in React Navigation?",
    answer:
      "Pass an object as the second argument to navigation.navigate('Details', { id: 42 }) and read it inside the target screen via route.params?.id.",
    code: `navigation.navigate('OrderDetails', { orderId: 'ORD-101' });\n// Inside OrderDetails:\nconst { orderId } = route.params;`,
    interviewAnswer:
      "Parameters are passed in navigation.navigate(routeName, params) and accessed via route.params, ideally typed with TypeScript param lists.",
    reactNativeRelevance:
      "Used whenever opening item details, edit forms, or filtered views from a list.",
  },
  {
    id: "rn-008",
    topicId: "rn-navigation-deep-linking",
    difficulty: "intermediate",
    question:
      "Why use useFocusEffect instead of useEffect for screen-focus actions?",
    answer:
      "In stack/tab navigators, a screen can stay mounted in memory while unfocused. useFocusEffect runs when the screen gains focus and cleans up on blur, whereas useEffect only runs on mount or dependency changes.",
    code: `useFocusEffect(\n  useCallback(() => {\n    refetchData();\n    return () => {};\n  }, [refetchData])\n);`,
    interviewAnswer:
      "useFocusEffect runs logic when a user actually views a focused screen rather than when a background screen is merely pre-mounted or still on the stack.",
    reactNativeRelevance:
      "Helpful for refreshing stale data or starting/pausing screen-specific activity on tab or stack focus.",
  },
  {
    id: "rn-009",
    topicId: "rn-navigation-deep-linking",
    difficulty: "intermediate",
    question:
      "How do you reset or replace the navigation stack (for example, after login or logout)?",
    answer:
      "Use navigation.reset(...) to replace the entire navigation state so the user cannot press Back into an authenticated or logged-out screen, or navigation.replace(...) to swap the current screen.",
    code: `navigation.reset({\n  index: 0,\n  routes: [{ name: 'MainTabs' }],\n});`,
    interviewAnswer:
      "navigation.reset clears or rebuilds the stack history, which prevents users from navigating back to login or onboarding screens after signing in.",
    reactNativeRelevance:
      "Crucial for authentication transitions, session expiry, and checkout completion flows.",
  },
  {
    id: "rn-010",
    topicId: "rn-navigation-deep-linking",
    difficulty: "intermediate",
    question:
      "How does deep linking (custom schemes and Universal Links / App Links) work?",
    answer:
      "Deep linking maps incoming URLs to screens using a linking configuration (prefixes and config screen map). Custom schemes (myapp://) open the app directly, while Universal Links (iOS) and App Links (Android) verify domain ownership via association files to open HTTPS URLs seamlessly.",
    code: `const linking = {\n  prefixes: ['https://example.com', 'myapp://'],\n  config: { screens: { Product: 'product/:id' } },\n};`,
    interviewAnswer:
      "I configure linking prefixes and route mappings in NavigationContainer, and set up Universal Links / App Links for verified HTTPS URLs across cold and warm starts.",
    reactNativeRelevance:
      "Powers marketing campaigns, shared links, payment redirects, and push notification navigation.",
  },

  // ==========================================
  // 3. API INTEGRATION & NETWORKING (rn-011 to rn-015)
  // ==========================================
  {
    id: "rn-011",
    topicId: "rn-api-integration-networking",
    difficulty: "beginner",
    question:
      "What are key differences between fetch and Axios in React Native?",
    answer:
      "fetch is built into the runtime and does not reject on HTTP error status codes like 404 or 500 by default. Axios is a library that automatically parses JSON, throws on non-2xx statuses, and supports request/response interceptors out of the box.",
    code: `const api = axios.create({ baseURL: 'https://api.example.com', timeout: 10000 });`,
    interviewAnswer:
      "fetch works natively with no extra dependency, while Axios simplifies JSON handling, timeouts, error status handling, and centralized interceptors.",
    reactNativeRelevance:
      "Standardizing an HTTP client keeps endpoints, headers, and error handling consistent across the app.",
  },
  {
    id: "rn-012",
    topicId: "rn-api-integration-networking",
    difficulty: "intermediate",
    question:
      "How do request and response interceptors work for auth headers and 401 handling?",
    answer:
      "Request interceptors attach auth tokens or headers before a request leaves; response interceptors handle global responses or errors, such as catching 401 Unauthorized to refresh tokens and retry failed requests.",
    code: `api.interceptors.request.use(async config => {\n  const token = await getAccessToken();\n  if (token) config.headers.Authorization = \`Bearer \${token}\`;\n  return config;\n});`,
    interviewAnswer:
      "Interceptors centralize cross-cutting concerns like attaching bearer tokens, logging, and handling 401 token refreshes in one place.",
    reactNativeRelevance:
      "Avoids duplicating auth header logic and error handling across dozens of API calls.",
  },
  {
    id: "rn-013",
    topicId: "rn-api-integration-networking",
    difficulty: "intermediate",
    question: "How do you cancel an in-flight network request in React Native?",
    answer:
      "Use AbortController and pass controller.signal to fetch or Axios requests, then call controller.abort() when a component unmounts or a new search query supersedes the previous one.",
    code: `const controller = new AbortController();\nfetch(url, { signal: controller.signal });\n// Later: controller.abort();`,
    interviewAnswer:
      "AbortController cancels outdated requests cleanly on cleanup or query changes, avoiding wasted bandwidth and stale state updates.",
    reactNativeRelevance:
      "Very useful in typeahead search bars, screen transitions, and detail views.",
  },
  {
    id: "rn-014",
    topicId: "rn-api-integration-networking",
    difficulty: "intermediate",
    question: "How do you handle transient failures with retries and backoff?",
    answer:
      "Retry idempotent requests (like GET) on transient network errors or 5xx responses using short delays (such as exponential backoff), while avoiding automatic retries on 4xx client errors or non-idempotent payments unless safe.",
    code: `async function fetchWithRetry(fn, retries = 2) {\n  try { return await fn(); } catch (err) {\n    if (retries <= 0) throw err;\n    return fetchWithRetry(fn, retries - 1);\n  }\n}`,
    interviewAnswer:
      "I retry transient failures with bounded attempts and backoff on safe requests, surfacing clear error states when retries are exhausted.",
    reactNativeRelevance:
      "Mobile networks frequently drop or fluctuate on cellular connections.",
  },
  {
    id: "rn-015",
    topicId: "rn-api-integration-networking",
    difficulty: "beginner",
    question: "What UI states should every API call manage?",
    answer:
      "Manage loading (initial load vs. pagination/refreshing), success data, empty state, and error state (including retry capability), while guarding against duplicate triggers.",
    code: `if (loading && !items.length) return <Loader />;\nif (error) return <ErrorView message={error} onRetry={load} />;`,
    interviewAnswer:
      "Tracking loading, error, empty, and loaded states explicitly ensures users always get clear feedback rather than blank screens or silent failures.",
    reactNativeRelevance:
      "Improves user trust and UX across feeds, forms, and account screens.",
  },

  // ==========================================
  // 4. REDUX TOOLKIT & RTK QUERY (rn-016 to rn-020)
  // ==========================================
  {
    id: "rn-016",
    topicId: "rn-redux-toolkit-rtk-query",
    difficulty: "beginner",
    question: "How does createSlice work in Redux Toolkit?",
    answer:
      "createSlice bundles initialState, reducers, and auto-generated action creators/types in one place. Inside reducers, Immer lets you write 'mutating' syntax safely while producing immutable state updates.",
    code: `const authSlice = createSlice({\n  name: 'auth',\n  initialState: { user: null },\n  reducers: {\n    setUser(state, action) { state.user = action.payload; },\n  },\n});`,
    interviewAnswer:
      "createSlice reduces boilerplate by generating actions and reducers together and using Immer for safe immutable updates.",
    reactNativeRelevance:
      "Provides clean, predictable global state for slices like auth, cart, or app settings.",
  },
  {
    id: "rn-017",
    topicId: "rn-redux-toolkit-rtk-query",
    difficulty: "intermediate",
    question: "How do you handle async actions with createAsyncThunk?",
    answer:
      "createAsyncThunk dispatches pending, fulfilled, and rejected actions automatically around an async payload creator, which you handle in extraReducers to update loading, data, and error fields.",
    code: `export const fetchProfile = createAsyncThunk('user/fetch', async (id) => {\n  const res = await api.get(\`/users/\${id}\`);\n  return res.data;\n});`,
    interviewAnswer:
      "createAsyncThunk standardizes async lifecycle states (pending, fulfilled, rejected) and handles errors cleanly in extraReducers.",
    reactNativeRelevance:
      "Useful for custom multi-step workflows that aren't simple CRUD server queries.",
  },
  {
    id: "rn-018",
    topicId: "rn-redux-toolkit-rtk-query",
    difficulty: "intermediate",
    question: "Why use createSelector for derived Redux state?",
    answer:
      "createSelector creates memoized selectors that only recompute when their input slices/values change, preventing unnecessary recalculations and component re-renders.",
    code: `const selectCompletedTodos = createSelector(\n  [state => state.todos.items],\n  items => items.filter(t => t.done)\n);`,
    interviewAnswer:
      "Memoized selectors avoid recomputing filtered or aggregated state on every store update when inputs haven't changed.",
    reactNativeRelevance:
      "Keeps derived list counts, filters, and totals fast as store size grows.",
  },
  {
    id: "rn-019",
    topicId: "rn-redux-toolkit-rtk-query",
    difficulty: "intermediate",
    question:
      "How does RTK Query simplify server state compared to manual slices/thunks?",
    answer:
      "RTK Query automates fetching, caching, request deduplication, polling, loading/error hooks, and cache invalidation via tags, reducing manual boilerplate for API data.",
    code: `const api = createApi({\n  reducerPath: 'api',\n  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),\n  endpoints: builder => ({\n    getPosts: builder.query({ query: () => '/posts', providesTags: ['Posts'] }),\n  }),\n});`,
    interviewAnswer:
      "RTK Query treats server state as a managed cache with automatic hooks, deduplication, and tag invalidation instead of hand-writing loading/error reducers for every endpoint.",
    reactNativeRelevance:
      "Cuts boilerplate significantly in data-heavy React Native apps.",
  },
  {
    id: "rn-020",
    topicId: "rn-redux-toolkit-rtk-query",
    difficulty: "advanced",
    question: "How do providesTags and invalidatesTags work in RTK Query?",
    answer:
      "Queries declare cache tags via providesTags, and mutations declare which tags become stale via invalidatesTags. When a mutation succeeds, matching cached queries automatically refetch.",
    code: `updateTodo: builder.mutation({\n  query: ({ id, ...patch }) => ({ url: \`/todos/\${id}\`, method: 'PATCH', body: patch }),\n  invalidatesTags: ['Todos'],\n});`,
    interviewAnswer:
      "Tag invalidation keeps cached server data fresh after mutations without manual store synchronization.",
    reactNativeRelevance:
      "Ensures lists and detail screens stay consistent after create, update, or delete actions.",
  },

  // ==========================================
  // 5. MVVM & CLEAN ARCHITECTURE (rn-021 to rn-025)
  // ==========================================
  {
    id: "rn-021",
    topicId: "rn-mvvm-clean-architecture",
    difficulty: "intermediate",
    question: "How does MVVM apply to a React Native screen?",
    answer:
      "The View (React Native screen/components) renders UI and dispatches user actions; the ViewModel (custom Hook or view-model class/store adapter) holds screen state, formatting, and actions; the Model represents domain entities and data sources.",
    code: `function useLoginViewModel(authRepo) {\n  const [loading, setLoading] = useState(false);\n  const login = async (email, pass) => {\n    setLoading(true);\n    try { return await authRepo.signIn(email, pass); } finally { setLoading(false); }\n  };\n  return { loading, login };\n}`,
    interviewAnswer:
      "In MVVM, I keep screens thin and move state transitions and actions into a ViewModel Hook or controller so UI and business logic stay decoupled.",
    reactNativeRelevance:
      "Makes screens easier to read, refactor, and test independently of JSX rendering.",
  },
  {
    id: "rn-022",
    topicId: "rn-mvvm-clean-architecture",
    difficulty: "intermediate",
    question:
      "What are the responsibilities of Domain, Data, and Presentation layers in Clean Architecture?",
    answer:
      "Presentation handles UI and screen state; Domain contains business entities, use cases, and repository interfaces; Data implements repositories and talks to APIs, local storage, or native modules.",
    code: `// Domain interface\nexport interface UserRepository { getUser(id: string): Promise<User>; }`,
    interviewAnswer:
      "Separating Presentation, Domain, and Data keeps core business rules independent of UI frameworks, API schemas, and storage engines.",
    reactNativeRelevance:
      "Helps large teams scale features and swap implementations (such as REST to GraphQL or AsyncStorage to MMKV) safely.",
  },
  {
    id: "rn-023",
    topicId: "rn-mvvm-clean-architecture",
    difficulty: "intermediate",
    question: "Why use the Repository pattern in mobile apps?",
    answer:
      "A Repository abstracts where data comes from (remote API, local cache, or both) behind a clean interface, letting ViewModels or use cases request data without knowing transport or storage details.",
    code: `class OrdersRepositoryImpl {\n  constructor(remote, cache) { this.remote = remote; this.cache = cache; }\n  async listOrders() { return this.remote.getOrders(); }\n}`,
    interviewAnswer:
      "Repositories hide data-source complexity and caching/fallback details behind a consistent contract.",
    reactNativeRelevance:
      "Simplifies offline caching, API changes, and unit testing with mock repositories.",
  },
  {
    id: "rn-024",
    topicId: "rn-mvvm-clean-architecture",
    difficulty: "beginner",
    question:
      "What problems happen when business logic and API calls live directly inside UI components?",
    answer:
      "Components become bloated and hard to read, logic gets duplicated across screens, testing requires rendering full UI trees, and small API or rule changes ripple through JSX.",
    code: `// Prefer calling a service/hook instead of embedding raw endpoint & mapping logic in JSX`,
    interviewAnswer:
      "Putting networking and business rules inside components couples UI to data details and makes testing and reuse harder.",
    reactNativeRelevance:
      "Common in growing React Native codebases when screens start small and accumulate logic.",
  },
  {
    id: "rn-025",
    topicId: "rn-mvvm-clean-architecture",
    difficulty: "intermediate",
    question:
      "How do you organize a feature-based folder structure in React Native?",
    answer:
      "Group files by feature (e.g., features/orders/{components,hooks,screens,services,types}) with shared UI/utilities in a common/shared folder, rather than dumping everything into flat global folders.",
    code: `src/\n  features/auth/{screens,hooks,services}\n  shared/{components,utils,theme}`,
    interviewAnswer:
      "Feature-based folders keep related code co-located, improve discoverability, and reduce cross-feature coupling.",
    reactNativeRelevance:
      "Makes onboarding and feature ownership much clearer in multi-developer mobile teams.",
  },

  // ==========================================
  // 6. PERFORMANCE OPTIMIZATION (rn-026 to rn-030)
  // ==========================================
  {
    id: "rn-026",
    topicId: "rn-performance-optimization",
    difficulty: "intermediate",
    question: "How do you optimize FlatList performance on large lists?",
    answer:
      "Use stable primitive keyExtractor, wrap row components in React.memo with memoized callbacks, avoid inline arrow functions/styles in renderItem, provide getItemLayout when item heights are fixed, and tune initialNumToRender/maxToRenderPerBatch.",
    code: `<FlatList\n  data={items}\n  keyExtractor={item => item.id}\n  renderItem={renderItem}\n  initialNumToRender={10}\n  removeClippedSubviews\n/>`,
    interviewAnswer:
      "I optimize lists by keeping row components memoized, stabilizing keys and callbacks, minimizing work inside renderItem, and profiling frame drops.",
    reactNativeRelevance:
      "List scrolling is one of the most visible performance areas in React Native apps.",
  },
  {
    id: "rn-027",
    topicId: "rn-performance-optimization",
    difficulty: "intermediate",
    question:
      "Why should you avoid passing inline objects or new functions to memoized children or lists?",
    answer:
      "Inline object literals ({ padding: 8 }) and inline functions (() => {}) create new references on every render, defeating shallow prop comparisons in React.memo or causing extra effect/child work.",
    code: `const rowStyle = useMemo(() => ({ padding: 12 }), []);`,
    interviewAnswer:
      "New references look changed under shallow equality, so memoizing styles/callbacks or using StyleSheet helps avoid unnecessary work.",
    reactNativeRelevance:
      "Especially noticeable in large lists, maps, or frequently updating screens.",
  },
  {
    id: "rn-028",
    topicId: "rn-performance-optimization",
    difficulty: "intermediate",
    question: "How do JS thread bottlenecks affect a React Native app?",
    answer:
      "Heavy synchronous loops, large JSON parsing, or excessive state updates on the JS thread can delay touch responses, list recycling, and JS-driven animations, causing dropped frames.",
    code: `// Offload or defer non-urgent heavy work and avoid synchronous loops on render`,
    interviewAnswer:
      "If the JS thread is blocked, interactions and JS-driven updates lag; keeping render functions light and deferring heavy work keeps the UI responsive.",
    reactNativeRelevance:
      "Critical on lower-end Android devices and heavy screens.",
  },
  {
    id: "rn-029",
    topicId: "rn-performance-optimization",
    difficulty: "beginner",
    question:
      "Why is ScrollView bad for long dynamic lists compared to FlatList?",
    answer:
      "ScrollView mounts and renders all children immediately, which increases initial render time and memory usage for large datasets. FlatList lazily renders items around the viewport.",
    code: `// Use FlatList for long/dynamic data; ScrollView for short static content`,
    interviewAnswer:
      "ScrollView renders everything upfront, whereas FlatList virtualizes/lazily renders items for long or dynamic lists.",
    reactNativeRelevance:
      "Prevents memory bloat and slow screen open times on feeds, catalogs, and histories.",
  },
  {
    id: "rn-030",
    topicId: "rn-performance-optimization",
    difficulty: "intermediate",
    question: "How do you optimize images and animations in React Native?",
    answer:
      "Use appropriately sized images, cache remote images, avoid large unoptimized assets, and run animations on the UI/native thread (such as useNativeDriver: true in Animated or Reanimated worklets) rather than driving layout/transform animations purely from JS.",
    code: `Animated.timing(opacity, { toValue: 1, duration: 250, useNativeDriver: true }).start();`,
    interviewAnswer:
      "I size/cache images properly and drive animations off the JS thread so smooth 60fps motion isn't blocked by JS work.",
    reactNativeRelevance:
      "Keeps transitions, gestures, and image-heavy screens fluid.",
  },

  // ==========================================
  // 7. NATIVE MODULES & NATIVE BRIDGE (rn-031 to rn-035)
  // ==========================================
  {
    id: "rn-031",
    topicId: "rn-native-modules-bridge",
    difficulty: "intermediate",
    question: "When do you need a custom Native Module in React Native?",
    answer:
      "When a feature requires platform SDKs or OS APIs not exposed by React Native or existing libraries—such as specialized hardware SDKs, custom background services, or existing Swift/Kotlin business code.",
    code: `// Expose a native method (e.g., getDeviceFingerprint) from iOS/Android to JS`,
    interviewAnswer:
      "I write a native module when integrating platform-specific SDKs or OS capabilities that aren't available in JavaScript or maintained community packages.",
    reactNativeRelevance:
      "Common in payments, Bluetooth/BLE, biometrics, device telemetry, and legacy native migrations.",
  },
  {
    id: "rn-032",
    topicId: "rn-native-modules-bridge",
    difficulty: "intermediate",
    question:
      "How did the legacy Native Bridge communicate between JS and native code?",
    answer:
      "The legacy Bridge passed serialized JSON messages asynchronously across batches between the JS thread and native threads, which introduced serialization overhead and asynchronous latency.",
    code: `// Legacy Bridge: JS <-> serialized JSON batch <-> Native`,
    interviewAnswer:
      "The legacy bridge communicated asynchronously by serializing data into JSON batches across threads, which added overhead for frequent or synchronous calls.",
    reactNativeRelevance:
      "Helps explain why JSI/New Architecture was introduced and how older codebases work.",
  },
  {
    id: "rn-033",
    topicId: "rn-native-modules-bridge",
    difficulty: "intermediate",
    question:
      "How do you send asynchronous events from native code to JavaScript?",
    answer:
      "Native code emits named events through an event emitter when native state changes (like download progress or sensor updates), and JS subscribes via an event listener and removes the subscription on cleanup.",
    code: `const sub = eventEmitter.addListener('OnDownloadProgress', event => console.log(event.progress));\n// Cleanup: sub.remove();`,
    interviewAnswer:
      "Native emits events to a registered listener in JS, and JS always unsubscribes on cleanup to prevent memory leaks.",
    reactNativeRelevance:
      "Used for streaming updates, location/sensor events, and native callbacks.",
  },
  {
    id: "rn-034",
    topicId: "rn-native-modules-bridge",
    difficulty: "intermediate",
    question: "Why is thread management important in native iOS/Android code?",
    answer:
      "UI updates on iOS (main queue) and Android (main/UI thread) must happen on the main thread, while heavy I/O or computation belongs on background threads so the UI stays responsive and doesn't crash or ANR.",
    code: `// Dispatch UI updates to main thread; run heavy work off main thread`,
    interviewAnswer:
      "Keeping UI operations on the main thread and heavy work off it prevents UI freezes, crashes, and Android ANRs.",
    reactNativeRelevance:
      "Essential whenever writing or debugging Swift, Objective-C, Kotlin, or Java code.",
  },
  {
    id: "rn-035",
    topicId: "rn-native-modules-bridge",
    difficulty: "beginner",
    question:
      "How do you handle platform differences between iOS and Android in React Native?",
    answer:
      "Use the Platform module (Platform.OS, Platform.select) for small differences, or .ios.js / .android.js file extensions for larger platform-specific implementations, while keeping shared logic common.",
    code: `const hitSlop = Platform.select({ ios: 8, android: 12, default: 8 });`,
    interviewAnswer:
      "I use Platform.select for minor tweaks and platform-specific files for larger differences, keeping shared logic unified.",
    reactNativeRelevance:
      "Accounts for OS conventions, permissions, and native SDK behaviors.",
  },

  // ==========================================
  // 8. REACT NATIVE NEW ARCHITECTURE (rn-036 to rn-040)
  // ==========================================
  {
    id: "rn-036",
    topicId: "rn-new-architecture",
    difficulty: "intermediate",
    question:
      "What is JSI (JavaScript Interface) in React Native's New Architecture?",
    answer:
      "JSI is a lightweight C++ interface that lets JavaScript hold direct references to C++/native host objects and invoke methods synchronously without JSON bridge serialization.",
    code: `// JSI allows direct JS <-> C++ host object calls without JSON serialization`,
    interviewAnswer:
      "JSI enables direct, synchronous communication between JS and native/C++ without JSON serialization overhead.",
    reactNativeRelevance:
      "Enables faster native bindings and libraries like MMKV and Reanimated.",
  },
  {
    id: "rn-037",
    topicId: "rn-new-architecture",
    difficulty: "intermediate",
    question: "What are TurboModules and how does Codegen help?",
    answer:
      "TurboModules are native modules loaded lazily on demand via JSI rather than eagerly at startup. Codegen generates type-safe native interface boilerplate from JS/TypeScript specs.",
    code: `// Spec defines typed methods -> Codegen generates native interfaces -> TurboModule loads lazily`,
    interviewAnswer:
      "TurboModules support lazy loading and JSI calls, while Codegen enforces type safety and reduces manual native boilerplate.",
    reactNativeRelevance:
      "Improves app startup time and type safety across JS and native boundaries.",
  },
  {
    id: "rn-038",
    topicId: "rn-new-architecture",
    difficulty: "intermediate",
    question:
      "What is the Fabric renderer, and how does layout work with Yoga?",
    answer:
      "Fabric is the New Architecture UI renderer that manages the React shadow tree and coordinates mounting/updating native views, using Yoga to compute Flexbox layouts.",
    code: `// React tree -> Shadow tree (Yoga layout) -> Fabric commits to native views`,
    interviewAnswer:
      "Fabric is the new rendering system that builds and commits shadow trees to native views alongside Yoga layout calculation.",
    reactNativeRelevance:
      "Improves UI rendering consistency, concurrent React support, and native view synchronization.",
  },
  {
    id: "rn-039",
    topicId: "rn-new-architecture",
    difficulty: "advanced",
    question: "What does Bridgeless mode mean in React Native?",
    answer:
      "Bridgeless mode removes reliance on the legacy bridge infrastructure so JS runs directly with JSI, TurboModules, and Fabric.",
    code: `// Bridgeless runs modern RN without legacy bridge initialization`,
    interviewAnswer:
      "Bridgeless mode eliminates the legacy bridge runtime layer in favor of JSI and modern architecture APIs.",
    reactNativeRelevance:
      "Simplifies startup and prepares apps for modern React Native releases.",
  },
  {
    id: "rn-040",
    topicId: "rn-new-architecture",
    difficulty: "intermediate",
    question:
      "What should you check when migrating a library or app to the New Architecture?",
    answer:
      "Verify third-party library compatibility with New Architecture/Fabric/TurboModules, ensure TypeScript/Codegen specs are valid, and test navigation, gestures, animations, and native modules on both iOS and Android.",
    code: `// Audit third-party native dependencies and test iOS + Android builds thoroughly`,
    interviewAnswer:
      "I check third-party library readiness, ensure specs/types align with Codegen, and run full regression checks on iOS and Android.",
    reactNativeRelevance:
      "Third-party native packages are often the main constraint during upgrades.",
  },

  // ==========================================
  // 9. STORAGE & OFFLINE APPLICATIONS (rn-041 to rn-045)
  // ==========================================
  {
    id: "rn-041",
    topicId: "rn-storage-offline-apps",
    difficulty: "intermediate",
    question:
      "How do MMKV, AsyncStorage, and SQLite/local DBs compare for React Native storage?",
    answer:
      "AsyncStorage is simple async key-value storage; MMKV is a fast synchronous key-value store well-suited for frequent reads/writes; SQLite or local databases (like WatermelonDB/Realm) fit structured, relational, or larger datasets.",
    code: `// Key-value: MMKV / AsyncStorage | Structured/large data: SQLite / local DB`,
    interviewAnswer:
      "I use key-value stores like MMKV for fast small settings/cache and SQLite/local DBs for structured or larger offline datasets.",
    reactNativeRelevance:
      "Picking the right storage engine avoids sluggish reads/writes and query bottlenecks.",
  },
  {
    id: "rn-042",
    topicId: "rn-storage-offline-apps",
    difficulty: "intermediate",
    question: "How do you design an offline mutation queue for mobile actions?",
    answer:
      "Persist pending actions (endpoint, payload, timestamp, idempotency key, retry count) in local storage when offline, and replay them in order when connectivity returns.",
    code: `const queueItem = { id: 'op-1', type: 'CREATE_NOTE', payload, status: 'PENDING' };`,
    interviewAnswer:
      "I persist queued operations locally with metadata like status and idempotency keys, then flush them sequentially once network connectivity is restored.",
    reactNativeRelevance:
      "Lets users create or update records smoothly even in poor or zero connectivity.",
  },
  {
    id: "rn-043",
    topicId: "rn-storage-offline-apps",
    difficulty: "advanced",
    question:
      "How do you handle sync conflicts when offline changes collide with server updates?",
    answer:
      "Common strategies include last-write-wins (by timestamp/version), server-wins, field-level merge, or explicit user resolution, paired with version/etag checks and idempotent APIs.",
    code: `// Compare updatedAt / version before applying or resolving conflict`,
    interviewAnswer:
      "Conflict resolution depends on domain criticality—ranging from version/timestamp rules to explicit user prompts—supported by idempotent endpoints.",
    reactNativeRelevance:
      "Prevents silent data loss when multiple devices or sessions edit the same record.",
  },
  {
    id: "rn-044",
    topicId: "rn-storage-offline-apps",
    difficulty: "intermediate",
    question:
      "How should you handle local database or storage schema migrations across app updates?",
    answer:
      "Version your schema, write incremental migration steps from version N to N+1, and test upgrades from older app versions so existing user data isn't lost or corrupted.",
    code: `if (schemaVersion < 2) { migrateV1ToV2(); }`,
    interviewAnswer:
      "I version local schemas and run incremental migrations on startup, testing upgrades from prior versions.",
    reactNativeRelevance:
      "Avoids crashes and data loss when rolling out new app versions.",
  },
  {
    id: "rn-045",
    topicId: "rn-storage-offline-apps",
    difficulty: "beginner",
    question:
      "What sensitive data should NOT be stored in plain AsyncStorage or unencrypted local storage?",
    answer:
      "Never store auth tokens, passwords, session secrets, or sensitive PII in plain unencrypted storage; use secure platform storage like Keychain or EncryptedSharedPreferences/Keystore.",
    code: `// Store auth tokens in secure storage, never plain AsyncStorage`,
    interviewAnswer:
      "Plain AsyncStorage isn't meant for secrets; sensitive tokens belong in iOS Keychain and Android Keystore/encrypted storage.",
    reactNativeRelevance:
      "Protects user accounts and credentials on compromised or rooted/jailbroken devices.",
  },

  // ==========================================
  // 10. PUSH NOTIFICATIONS (rn-046 to rn-050)
  // ==========================================
  {
    id: "rn-046",
    topicId: "rn-push-notifications",
    difficulty: "intermediate",
    question:
      "How do FCM and APNs work together for React Native push notifications?",
    answer:
      "APNs delivers push notifications on iOS, while FCM handles Android push delivery (and can also coordinate or forward to APNs depending on setup). The app registers for a push token and sends it to the backend.",
    code: `const token = await messaging().getToken();\nawait api.post('/devices/token', { token, platform: Platform.OS });`,
    interviewAnswer:
      "APNs handles iOS push delivery and FCM handles Android; the client registers a token and syncs it with the backend.",
    reactNativeRelevance:
      "Core setup for order alerts, messages, reminders, and re-engagement.",
  },
  {
    id: "rn-047",
    topicId: "rn-push-notifications",
    difficulty: "intermediate",
    question:
      "What are the differences between foreground, background, and killed/quit app states for notifications?",
    answer:
      "In foreground, the app is active and handles incoming messages in-app (often showing a custom banner); in background or killed/quit states, the OS handles notification display and delivers tap payloads when the user opens the app.",
    code: `// Handle foreground message listener + getInitialNotification / onNotificationOpenedApp`,
    interviewAnswer:
      "Behavior differs across foreground, background, and quit states, so I test both incoming message handling and tap-to-open navigation in all three states.",
    reactNativeRelevance:
      "A common source of missed notifications or broken deep links if only tested while open.",
  },
  {
    id: "rn-048",
    topicId: "rn-push-notifications",
    difficulty: "beginner",
    question:
      "How do notification permissions and Android notification channels work?",
    answer:
      "Request runtime notification permission at an appropriate moment and handle denied/blocked states gracefully. On Android 8+, create notification channels (with importance/sound) before posting notifications.",
    code: `// Ensure Android channel exists and request user permission before relying on alerts`,
    interviewAnswer:
      "I request permissions with clear context and configure Android notification channels so alerts display with the expected priority.",
    reactNativeRelevance:
      "Required on modern Android and iOS versions for notifications to appear.",
  },
  {
    id: "rn-049",
    topicId: "rn-push-notifications",
    difficulty: "intermediate",
    question:
      "How do you navigate to a specific screen when a user taps a push notification?",
    answer:
      "Include structured route data (such as screen name and entity ID) in the notification payload, and navigate once the navigation container is ready—handling both cold start (initial notification) and background tap events.",
    code: `if (remoteMessage?.data?.screen === 'OrderDetails') {\n  navigate('OrderDetails', { orderId: remoteMessage.data.orderId });\n}`,
    interviewAnswer:
      "I pass structured route params in the payload and route once navigation is ready for both cold launches and background taps.",
    reactNativeRelevance:
      "Makes notifications actionable instead of just opening the home screen.",
  },
  {
    id: "rn-050",
    topicId: "rn-push-notifications",
    difficulty: "intermediate",
    question: "How do you handle token refresh and logout for push tokens?",
    answer:
      "Listen for token refresh events to update the backend, and unregister or disassociate the device token on user logout so a logged-out device doesn't receive another user's private notifications.",
    code: `// On logout: notify backend to detach token from current user`,
    interviewAnswer:
      "Tokens can rotate, and detaching tokens on logout prevents cross-account notification leaks on shared devices.",
    reactNativeRelevance:
      "Important for privacy, accuracy, and reliable delivery.",
  },

  // ==========================================
  // 11. AUTHENTICATION & SECURITY (rn-051 to rn-055)
  // ==========================================
  {
    id: "rn-051",
    topicId: "rn-auth-security",
    difficulty: "intermediate",
    question:
      "Where should access tokens and refresh tokens be stored in React Native?",
    answer:
      "Store tokens in secure OS-backed storage—Keychain on iOS and EncryptedSharedPreferences / Android Keystore—never in plain AsyncStorage or hardcoded in source.",
    code: `await secureStorage.setItem('refresh_token', refreshToken);`,
    interviewAnswer:
      "I store tokens in Keychain on iOS and encrypted Keystore-backed storage on Android rather than unencrypted storage.",
    reactNativeRelevance:
      "Protects session credentials against local file inspection.",
  },
  {
    id: "rn-052",
    topicId: "rn-auth-security",
    difficulty: "intermediate",
    question:
      "How does a token refresh flow work when an access token expires?",
    answer:
      "When an API call returns 401 due to an expired access token, use the refresh token to request a new access token, queue concurrent 401 requests while refreshing so only one refresh call runs, and retry queued requests—or log out if refresh fails.",
    code: `// Queue concurrent 401s behind a single refresh promise, then retry`,
    interviewAnswer:
      "I serialize concurrent refresh calls so multiple simultaneous 401s don't race, retrying failed requests with the new token or clearing session on failure.",
    reactNativeRelevance:
      "Keeps users signed in smoothly without abrupt logouts during normal usage.",
  },
  {
    id: "rn-053",
    topicId: "rn-auth-security",
    difficulty: "advanced",
    question:
      "What is SSL/TLS certificate pinning, and what trade-offs should you consider?",
    answer:
      "Certificate or public-key pinning verifies that the server's certificate/key matches expected values to reduce man-in-the-middle risk. Trade-offs include potential outages if certificates rotate without an app update, so plan pin rotation and fallback carefully.",
    code: `// Pin public keys/certs with backup pins and a clear rotation plan`,
    interviewAnswer:
      "Pinning strengthens transport security against MITM, but requires backup pins and rotation planning to avoid locking users out during cert renewals.",
    reactNativeRelevance:
      "Used in higher-security fintech, healthcare, or enterprise apps.",
  },
  {
    id: "rn-054",
    topicId: "rn-auth-security",
    difficulty: "intermediate",
    question:
      "How do you avoid leaking sensitive data in logs, screenshots, or crash reports?",
    answer:
      "Strip or redact tokens, passwords, and PII from console logs and error reporters, disable verbose debug logs in production builds, and sanitize payloads before sending analytics/crash events.",
    code: `if (!__DEV__) { /* avoid verbose debug logging of payloads/tokens */ }`,
    interviewAnswer:
      "I guard debug logs with __DEV__ and sanitize sensitive fields before logging or reporting errors.",
    reactNativeRelevance:
      "Prevents accidental exposure of secrets or user data in production logs.",
  },
  {
    id: "rn-055",
    topicId: "rn-auth-security",
    difficulty: "intermediate",
    question: "What basic hardening practices apply to release mobile builds?",
    answer:
      "Use HTTPS everywhere, validate inputs on both client and server, keep dependencies updated, enable code/resource shrinking/obfuscation where appropriate, and never embed secret API keys in client bundles.",
    code: `// Keep secret keys on backend servers; treat client config as public`,
    interviewAnswer:
      "Client apps cannot keep secrets truly hidden, so sensitive keys stay on the backend alongside transport security and release build hardening.",
    reactNativeRelevance: "Baseline security hygiene for production apps.",
  },

  // ==========================================
  // 12. TESTING – JEST, DETOX (rn-056 to rn-060)
  // ==========================================
  {
    id: "rn-056",
    topicId: "rn-testing-jest-detox",
    difficulty: "beginner",
    question:
      "How do you write a unit test in Jest for a pure utility or reducer?",
    answer:
      "Import the pure function or reducer, pass deterministic inputs, and assert the returned output or next state using expect(...).",
    code: `test('increments counter', () => {\n  expect(reducer({ count: 1 }, { type: 'INC' })).toEqual({ count: 2 });\n});`,
    interviewAnswer:
      "Pure functions and reducers are fast to unit test in Jest by passing inputs and asserting outputs without needing UI rendering.",
    reactNativeRelevance:
      "Gives fast, reliable coverage for business logic, formatters, and state transitions.",
  },
  {
    id: "rn-057",
    topicId: "rn-testing-jest-detox",
    difficulty: "intermediate",
    question:
      "How do you test user interactions and async UI updates with React Native Testing Library?",
    answer:
      "Render the component, query elements by role/text/testID, fire events like fireEvent.press or fireEvent.changeText, and use findBy* or waitFor for async updates.",
    code: `const { getByText, findByText } = render(<LoginScreen />);\nfireEvent.press(getByText('Sign in'));\nexpect(await findByText('Welcome')).toBeTruthy();`,
    interviewAnswer:
      "I test components by simulating user actions and awaiting async UI changes rather than asserting internal implementation details.",
    reactNativeRelevance:
      "Catches regressions in forms, conditional rendering, and error/loading states.",
  },
  {
    id: "rn-058",
    topicId: "rn-testing-jest-detox",
    difficulty: "intermediate",
    question: "How do you mock modules, APIs, or native dependencies in Jest?",
    answer:
      "Use jest.fn() for callback/function mocks and jest.mock(...) for modules or APIs, resetting mocks between tests so tests stay isolated.",
    code: `const onPress = jest.fn();\n// after press: expect(onPress).toHaveBeenCalledTimes(1);`,
    interviewAnswer:
      "I mock external boundaries like API clients or native modules with jest.fn and jest.mock while keeping assertions focused on behavior.",
    reactNativeRelevance:
      "Keeps Jest tests fast and deterministic without real network calls or native device dependencies.",
  },
  {
    id: "rn-059",
    topicId: "rn-testing-jest-detox",
    difficulty: "intermediate",
    question: "How does Detox differ from Jest component testing?",
    answer:
      "Jest runs fast unit/component tests in a JS test environment, whereas Detox runs end-to-end tests against a real app build on a simulator/emulator or device, synchronizing with app activity.",
    code: `await element(by.id('login-email')).typeText('user@example.com');\nawait element(by.id('login-submit')).tap();`,
    interviewAnswer:
      "Detox validates full user journeys across screens, navigation, and native views on a real device/simulator rather than isolated JS/component units.",
    reactNativeRelevance:
      "Verifies critical end-to-end flows like login, checkout, and navigation.",
  },
  {
    id: "rn-060",
    topicId: "rn-testing-jest-detox",
    difficulty: "intermediate",
    question: "How do you reduce flakiness in end-to-end tests?",
    answer:
      "Use clear testIDs, avoid arbitrary sleep timeouts where possible, reset or isolate test state/network mocks deterministically, and keep E2E suites focused on high-value flows.",
    code: `await waitFor(element(by.id('feed-list'))).toBeVisible().withTimeout(5000);`,
    interviewAnswer:
      "I reduce E2E flakiness with deterministic test data/mocks, explicit visibility waits, and clean testIDs.",
    reactNativeRelevance: "Makes CI pipelines trustworthy instead of noisy.",
  },

  // ==========================================
  // 13. CI/CD – FASTLANE, GITHUB ACTIONS (rn-061 to rn-065)
  // ==========================================
  {
    id: "rn-061",
    topicId: "rn-cicd-fastlane-github-actions",
    difficulty: "beginner",
    question: "What checks should run on every pull request in GitHub Actions?",
    answer:
      "Run dependency installation (with cache), TypeScript type-checking, linting, and Jest unit/component tests on every PR so broken code is caught before merge.",
    code: `- run: npm run typecheck && npm run lint && npm test -- --watchAll=false`,
    interviewAnswer:
      "Every PR should run type-checking, linting, and unit tests so basic errors and regressions are blocked automatically.",
    reactNativeRelevance: "Keeps the main branch healthy across contributors.",
  },
  {
    id: "rn-062",
    topicId: "rn-cicd-fastlane-github-actions",
    difficulty: "intermediate",
    question:
      "What role does Fastlane play alongside GitHub Actions in mobile CI/CD?",
    answer:
      "GitHub Actions orchestrates workflows, runners, and secrets, while Fastlane automates repetitive mobile tasks like incrementing build numbers, managing signing/builds, and uploading to TestFlight or Google Play.",
    code: `lane :beta do\n  increment_build_number\n  build_app(scheme: "MyApp")\n  upload_to_testflight\nend`,
    interviewAnswer:
      "GitHub Actions triggers and runs the CI pipeline, and Fastlane encapsulates repeatable iOS/Android build, signing, and release lanes.",
    reactNativeRelevance:
      "Reduces manual Xcode/Android Studio release steps and human error.",
  },
  {
    id: "rn-063",
    topicId: "rn-cicd-fastlane-github-actions",
    difficulty: "intermediate",
    question:
      "How should signing credentials, keystores, and API secrets be handled in CI?",
    answer:
      "Store certificates, provisioning profiles, Android keystores, and store API keys in encrypted CI secrets/keychains—never commit secrets or signing passwords to Git.",
    code: `// Inject secrets via CI environment variables / encrypted secret store at build time`,
    interviewAnswer:
      "Secrets and signing keys live in encrypted CI secrets and are injected at build time, never checked into source control.",
    reactNativeRelevance:
      "Prevents credential leaks and enables automated builds from any CI runner.",
  },
  {
    id: "rn-064",
    topicId: "rn-cicd-fastlane-github-actions",
    difficulty: "intermediate",
    question:
      "How do you manage staging and production environments in mobile builds?",
    answer:
      "Separate staging and production app IDs/bundle IDs, display names, and environment configs so testers and production users can install side by side and hit the right backend environment.",
    code: `// Separate staging vs production API base URLs and bundle/application IDs`,
    interviewAnswer:
      "I separate staging and production environments with distinct bundle/application IDs and environment configs so staging never points to production by mistake.",
    reactNativeRelevance:
      "Essential for safe QA testing and release verification.",
  },
  {
    id: "rn-065",
    topicId: "rn-cicd-fastlane-github-actions",
    difficulty: "beginner",
    question: "How does caching speed up React Native CI workflows?",
    answer:
      "Caching package manager caches (npm/yarn/pnpm), Gradle caches, and CocoaPods/build caches avoids re-downloading dependencies on every run, cutting build times significantly.",
    code: `- uses: actions/cache@v4\n  with:\n    path: ~/.npm\n    key: npm-\${{ hashFiles('**/package-lock.json') }}`,
    interviewAnswer:
      "Caching dependencies and build artifacts speeds up CI feedback loops and reduces runner minutes.",
    reactNativeRelevance:
      "Mobile builds can be slow, so smart caching makes daily PRs much faster.",
  },

  // ==========================================
  // 14. PAYMENTS & THIRD-PARTY SDK INTEGRATION (rn-066 to rn-070)
  // ==========================================
  {
    id: "rn-066",
    topicId: "rn-payments-third-party-sdk",
    difficulty: "intermediate",
    question:
      "Why must payment confirmation and order fulfillment be verified on the backend rather than trusting the client alone?",
    answer:
      "Client apps can be interrupted, lose network mid-checkout, or be tampered with. The backend creates/verifies payment intents/orders and processes signed webhooks to fulfill orders reliably.",
    code: `// Client initiates checkout -> SDK completes UI flow -> Backend verifies via webhook/API`,
    interviewAnswer:
      "Payment status and order fulfillment must be confirmed server-side via payment APIs and webhooks because client callbacks alone can be missed or spoofed.",
    reactNativeRelevance:
      "Prevents double-charging, lost orders, or unauthorized fulfillment.",
  },
  {
    id: "rn-067",
    topicId: "rn-payments-third-party-sdk",
    difficulty: "intermediate",
    question: "What payment states should your app handle during checkout?",
    answer:
      "Handle user cancellation, payment failure/declined, pending/processing states, and success—disabling duplicate pay taps while processing and showing clear next steps.",
    code: `if (isSubmitting) return;\n// Handle 'succeeded' | 'canceled' | 'failed' | 'pending'`,
    interviewAnswer:
      "I guard against double-taps and explicitly handle cancelled, failed, pending, and succeeded payment outcomes.",
    reactNativeRelevance:
      "Reduces support tickets and user confusion during checkout.",
  },
  {
    id: "rn-068",
    topicId: "rn-payments-third-party-sdk",
    difficulty: "intermediate",
    question:
      "When should you use In-App Purchases (IAP) / store billing vs. external payment SDKs?",
    answer:
      "Platform store rules (Apple App Store / Google Play) generally require In-App Purchases for digital goods and subscriptions consumed in the app, while physical goods or services often use payment gateways like Stripe or Razorpay.",
    code: `// Digital in-app content/subscriptions -> Store IAP | Physical/external goods -> Payment gateway`,
    interviewAnswer:
      "I follow store guidelines—using IAP for digital in-app purchases/subscriptions and payment gateways where appropriate for physical goods or services.",
    reactNativeRelevance:
      "Critical to avoid app store rejection or policy violations.",
  },
  {
    id: "rn-069",
    topicId: "rn-payments-third-party-sdk",
    difficulty: "beginner",
    question:
      "What should you check before integrating a third-party SDK (analytics, crash reporting, maps, chat)?",
    answer:
      "Check New Architecture compatibility, iOS/Android permissions and privacy disclosures, bundle size impact, initialization order, and active maintenance.",
    code: `// Initialize SDKs cleanly at app startup with safe fallbacks`,
    interviewAnswer:
      "I evaluate SDK maintenance, New Architecture support, privacy/permission requirements, and startup impact before adding it.",
    reactNativeRelevance:
      "Prevents hard-to-debug native build issues and privacy surprises.",
  },
  {
    id: "rn-070",
    topicId: "rn-payments-third-party-sdk",
    difficulty: "intermediate",
    question:
      "How do you isolate third-party SDKs so they are easier to upgrade or replace later?",
    answer:
      "Wrap third-party SDK calls behind your own thin service or adapter module (such as analytics.track(...) or payments.pay(...)) instead of importing SDK methods directly across dozens of screens.",
    code: `export const analytics = {\n  track(event, props) { /* delegate to SDK */ },\n};`,
    interviewAnswer:
      "Wrapping SDKs behind an internal facade keeps screen code clean and lets you swap or upgrade SDKs in one place.",
    reactNativeRelevance:
      "Saves significant refactoring when SDK APIs change or business needs shift.",
  },

  // ==========================================
  // 15. REAL-WORLD CODING AND MACHINE CODING (rn-071 to rn-075)
  // ==========================================
  {
    id: "rn-071",
    topicId: "rn-real-world-machine-coding",
    difficulty: "intermediate",
    question:
      "Machine Coding: Build a debounced search input with loading, empty, and error states.",
    answer:
      "Debounce text input changes with a timer in useEffect (cleaning up on every keystroke), cancel stale requests with AbortController, and render loading, empty, error, or result states.",
    code: `useEffect(() => {\n  const controller = new AbortController();\n  const timer = setTimeout(() => searchApi(query, controller.signal), 350);\n  return () => { clearTimeout(timer); controller.abort(); };\n}, [query]);`,
    interviewAnswer:
      "I debounce user typing so requests only fire after a pause, abort stale calls, and clearly render loading, empty, and error states.",
    reactNativeRelevance:
      "One of the most common React Native machine-coding interview tasks.",
  },
  {
    id: "rn-072",
    topicId: "rn-real-world-machine-coding",
    difficulty: "intermediate",
    question:
      "Machine Coding: Implement infinite scroll pagination and pull-to-refresh on a FlatList.",
    answer:
      "Track items, page, hasMore, isLoadingMore, and isRefreshing; trigger fetchNextPage in onEndReached when hasMore && !isLoadingMore, and reset to page 1 in onRefresh.",
    code: `<FlatList\n  data={items}\n  keyExtractor={item => item.id}\n  renderItem={renderItem}\n  refreshing={isRefreshing}\n  onRefresh={handleRefresh}\n  onEndReached={handleLoadMore}\n  onEndReachedThreshold={0.4}\n/>`,
    interviewAnswer:
      "I guard onEndReached with hasMore and loading flags to prevent duplicate page requests, and reset pagination cleanly on pull-to-refresh.",
    reactNativeRelevance:
      "Core pattern for feeds, product listings, and transaction histories.",
  },
  {
    id: "rn-073",
    topicId: "rn-real-world-machine-coding",
    difficulty: "beginner",
    question:
      "Machine Coding: Build a login form with email/password validation and submit state.",
    answer:
      "Manage form values, touched/error messages, and submitting state; validate inputs before calling the API, disable the submit button while submitting, and show server or validation errors clearly.",
    code: `const canSubmit = email.trim().length > 0 && password.length >= 6 && !submitting;`,
    interviewAnswer:
      "I validate inputs clearly, prevent double submission while requests are in flight, and display actionable validation or API errors.",
    reactNativeRelevance:
      "Tests state handling, controlled TextInputs, event handling, and UX edge cases.",
  },
  {
    id: "rn-074",
    topicId: "rn-real-world-machine-coding",
    difficulty: "intermediate",
    question:
      "Machine Coding: Implement a toggleable item list with selection count and 'Select All / Clear' actions.",
    answer:
      "Store selected IDs in an array or Set in state, toggle IDs immutably on row press, derive total selected count, and provide bulk select/clear actions.",
    code: `const toggleId = id => setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);`,
    interviewAnswer:
      "I keep selection state immutable by ID and derive counts cleanly from state rather than duplicating derived counters.",
    reactNativeRelevance:
      "Common in multi-select checklists, cart/item actions, and batch workflows.",
  },
  {
    id: "rn-075",
    topicId: "rn-real-world-machine-coding",
    difficulty: "intermediate",
    question:
      "Machine Coding: Build a reusable Modal / Bottom Sheet component controlled by parent state.",
    answer:
      "Accept visible, onClose, title, and children props; render a backdrop press handler and close button, and ensure closing resets or avoids stale modal state.",
    code: `<Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>\n  <Pressable style={styles.backdrop} onPress={onClose}>\n    <Pressable style={styles.sheet}>{children}</Pressable>\n  </Pressable>\n</Modal>`,
    interviewAnswer:
      "I keep modal visibility and callbacks controlled via clean props, support Android back/dismiss handlers, and prevent backdrop taps inside content from closing unintentionally.",
    reactNativeRelevance:
      "Tests component composition, event propagation, and reusable UI design.",
  },
];
