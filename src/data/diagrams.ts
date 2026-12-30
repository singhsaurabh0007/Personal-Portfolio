export interface UseCaseActor {
  id: string;
  label: string;
  side: 'left' | 'right';
}

export interface UseCaseNode {
  id: string;
  label: string;
  sublabel?: string;
}

export interface UseCaseRelation {
  from: string; // actor id or usecase id
  to: string; // usecase id
  type?: 'association' | 'include' | 'extend';
}

export interface WorkflowStep {
  id: string;
  stage: string;
  layer: string;
  title: string;
  detail: string;
  io?: string;
}

export interface ModelEntity {
  name: string;
  kind: string; // e.g., 'Mongoose Schema', 'C++ Class', 'Spring Bean', 'PG Table'
  fields: string[];
  relationNote?: string;
}

export interface ProjectDiagramSuite {
  slug: string;
  useCase: {
    systemTitle: string;
    subtitle: string;
    actors: UseCaseActor[];
    useCases: UseCaseNode[];
    relations: UseCaseRelation[];
  };
  workflow: {
    title: string;
    subtitle: string;
    steps: WorkflowStep[];
  };
  model: {
    title: string;
    subtitle: string;
    entities: ModelEntity[];
  };
}

export const PROJECT_DIAGRAMS: Record<string, ProjectDiagramSuite> = {
  'skillbridge-ai': {
    slug: 'skillbridge-ai',
    useCase: {
      systemTitle: 'SkillBridge AI Platform',
      subtitle: 'Actors, core career intelligence flows, and external LLM integration verified from backend routes.',
      actors: [
        { id: 'seeker', label: 'Job Seeker / Student', side: 'left' },
        { id: 'beginner', label: 'Beginner Learner', side: 'left' },
        { id: 'openrouter', label: 'OpenRouter LLM API', side: 'right' },
        { id: 'mongodb', label: 'MongoDB Atlas / Local', side: 'right' },
      ],
      useCases: [
        { id: 'auth', label: 'Register & Login (JWT)', sublabel: '/api/auth' },
        { id: 'upload', label: 'Upload & Parse PDF Resume', sublabel: 'Multer + pdf-parse' },
        { id: 'analyze', label: 'Analyze Against Job Desc.', sublabel: 'Levenshtein + Score' },
        { id: 'roadmap', label: 'Generate Career Roadmap', sublabel: 'Multi-phase AI plan' },
        { id: 'beginner-rm', label: 'Create Beginner Roadmap', sublabel: 'No-Resume Mode' },
        { id: 'history', label: 'Track History & Score Trend', sublabel: 'Dashboard / History' },
        { id: 'cache', label: 'Cache Learning Resources', sublabel: 'ResourceCache' },
      ],
      relations: [
        { from: 'seeker', to: 'auth', type: 'association' },
        { from: 'seeker', to: 'upload', type: 'association' },
        { from: 'seeker', to: 'analyze', type: 'association' },
        { from: 'seeker', to: 'roadmap', type: 'association' },
        { from: 'seeker', to: 'history', type: 'association' },
        { from: 'beginner', to: 'beginner-rm', type: 'association' },
        { from: 'upload', to: 'openrouter', type: 'include' },
        { from: 'analyze', to: 'openrouter', type: 'include' },
        { from: 'roadmap', to: 'openrouter', type: 'include' },
        { from: 'beginner-rm', to: 'openrouter', type: 'include' },
        { from: 'roadmap', to: 'cache', type: 'include' },
        { from: 'cache', to: 'mongodb', type: 'association' },
        { from: 'history', to: 'mongodb', type: 'association' },
      ],
    },
    workflow: {
      title: 'Resume-to-Roadmap Pipeline',
      subtitle: 'Exact runtime execution path from PDF upload to cached multi-phase roadmap generation.',
      steps: [
        {
          id: '1',
          stage: 'STEP 01',
          layer: 'Auth & Client',
          title: 'JWT Authentication',
          detail: 'User signs in via /api/auth; bcrypt verifies password and issues a 7-day JWT guarding dashboard routes.',
          io: 'Bearer token',
        },
        {
          id: '2',
          stage: 'STEP 02',
          layer: 'Ingestion',
          title: 'PDF Upload & Parsing',
          detail: 'Multer validates PDF (<= 5 MB), pdf-parse extracts text, regex splits sections, and skillDictionary tags skills.',
          io: 'Resume doc',
        },
        {
          id: '3',
          stage: 'STEP 03',
          layer: 'Matching Engine',
          title: 'Deterministic Skill Match',
          detail: 'skillMatcher.js scores exact matches (60), Levenshtein partial >0.75 (20), missing penalty (-15), project bonus (15).',
          io: 'Score 0–100',
        },
        {
          id: '4',
          stage: 'STEP 04',
          layer: 'AI Service',
          title: 'OpenRouter LLM Failover',
          detail: 'Calls step-3.5-flash (30s AbortController timeout); retries nemotron-nano fallback and parses JSON safely.',
          io: 'Structured JSON',
        },
        {
          id: '5',
          stage: 'STEP 05',
          layer: 'Persistence',
          title: 'MongoDB & Resource Cache',
          detail: 'Saves JobAnalysis & Roadmap schemas; caches curated resources by unique compound key { skill, level }.',
          io: 'History & Charts',
        },
      ],
    },
    model: {
      title: 'Mongoose Data Model (5 Collections)',
      subtitle: 'Verified directly from SkillBridge-AI/backend/models/*.js.',
      entities: [
        {
          name: 'User',
          kind: 'Mongoose Schema',
          fields: ['name: String', 'email: String (unique)', 'password: String (bcrypt)', 'targetRole: String', 'role: user | admin'],
          relationNote: '1 → N Resumes, Analyses, Roadmaps',
        },
        {
          name: 'Resume',
          kind: 'Mongoose Schema',
          fields: ['userId: ObjectId (ref User)', 'fileName / filePath', 'parsedText: String', 'extractedSkills (7 buckets)', 'education, experience, projects[]'],
          relationNote: 'Referenced by JobAnalysis & Roadmap',
        },
        {
          name: 'JobAnalysis',
          kind: 'Mongoose Schema',
          fields: ['userId, resumeId', 'jdText, jobTitle', 'matchedSkills / missingSkills[]', 'partialMatches[{ similarity }]', 'matchScore & scoreBreakdown'],
          relationNote: 'Powers Analysis History trend',
        },
        {
          name: 'Roadmap',
          kind: 'Mongoose Schema',
          fields: ['userId, resumeId?, analysisId?', 'targetRole, estimatedTimeline', 'phases[{ skills, projects, resources }]', 'interviewPrep{ topics, tips }', 'isBeginnerMode: Boolean'],
          relationNote: 'Supports No-Resume Beginner Mode',
        },
        {
          name: 'ResourceCache',
          kind: 'Mongoose Schema',
          fields: ['skill: String (indexed)', 'level: beginner|inter|adv', 'youtube[], courses[], docs[]', 'practice: [String]'],
          relationNote: 'Unique index on { skill, level }',
        },
      ],
    },
  },

  resqroute: {
    slug: 'resqroute',
    useCase: {
      systemTitle: 'ResQRoute Emergency Routing System',
      subtitle: 'Operational use cases linking the React/Leaflet console, C++17 graph engine, PostgreSQL, and OpenStreetMap.',
      actors: [
        { id: 'dispatcher', label: 'Dispatcher / Operator', side: 'left' },
        { id: 'planner', label: 'Evacuation Planner', side: 'left' },
        { id: 'osm', label: 'Overpass / Nominatim', side: 'right' },
        { id: 'cpp', label: 'C++17 Engine (IPC)', side: 'right' },
      ],
      useCases: [
        { id: 'import', label: 'Import Indian City OSM', sublabel: '/api/osm/import' },
        { id: 'route', label: 'Calculate Shortest Path', sublabel: 'Dijkstra / A*' },
        { id: 'compare', label: 'Compare & Benchmark', sublabel: 'Time & nodes explored' },
        { id: 'traffic', label: 'Simulate Traffic / Closures', sublabel: 'Dynamic edge weights' },
        { id: 'dispatch', label: 'Create Incident & Dispatch', sublabel: 'Nearest ambulance' },
        { id: 'evac', label: 'Max Flow & Bottleneck Cut', sublabel: 'Dinic + Min-Cut BFS' },
        { id: 'registry', label: 'Manage Hospitals & Fleet', sublabel: 'PostgreSQL 17' },
      ],
      relations: [
        { from: 'dispatcher', to: 'route', type: 'association' },
        { from: 'dispatcher', to: 'dispatch', type: 'association' },
        { from: 'dispatcher', to: 'traffic', type: 'association' },
        { from: 'dispatcher', to: 'registry', type: 'association' },
        { from: 'planner', to: 'import', type: 'association' },
        { from: 'planner', to: 'evac', type: 'association' },
        { from: 'planner', to: 'compare', type: 'association' },
        { from: 'import', to: 'osm', type: 'include' },
        { from: 'route', to: 'cpp', type: 'include' },
        { from: 'compare', to: 'cpp', type: 'include' },
        { from: 'evac', to: 'cpp', type: 'include' },
        { from: 'dispatch', to: 'route', type: 'include' },
        { from: 'traffic', to: 'route', type: 'extend' },
      ],
    },
    workflow: {
      title: 'Hybrid Node-to-C++17 Routing & Dispatch Flow',
      subtitle: 'Zero-reload architecture keeping OpenStreetMap road graphs warm inside a persistent C++17 process.',
      steps: [
        {
          id: '1',
          stage: 'STEP 01',
          layer: 'Map Data',
          title: 'OSM Ingestion & Indexing',
          detail: 'OSMParser reads highway XML ways into adjacency lists; SpatialIndex builds a 200×200 lat/lon grid for snapping.',
          io: 'In-memory Graph',
        },
        {
          id: '2',
          stage: 'STEP 02',
          layer: 'Frontend',
          title: 'User Click / Incident Request',
          detail: 'Dispatcher selects coordinates, traffic multipliers, road closures, or evacuation source/sink on Leaflet.',
          io: 'HTTP REST JSON',
        },
        {
          id: '3',
          stage: 'STEP 03',
          layer: 'Express API',
          title: 'JSON-RPC IPC Bridge',
          detail: 'EngineClient writes newline-delimited JSON with a unique request ID over stdin to the persistent C++ binary.',
          io: 'stdin / stdout IPC',
        },
        {
          id: '4',
          stage: 'STEP 04',
          layer: 'C++17 Engine',
          title: 'Algorithm Execution',
          detail: 'Runs Dijkstra, admissible Haversine A* (max 100 km/h), or Dinic Max Flow + residual BFS Min Cut in milliseconds.',
          io: 'Path, time, nodes',
        },
        {
          id: '5',
          stage: 'STEP 05',
          layer: 'DB & Render',
          title: 'Persist & Visualize Route',
          detail: 'Logs incidents, ambulances, hospitals, and runs in PostgreSQL 17; renders path & red bottleneck edges on map.',
          io: 'Live Leaflet UI',
        },
      ],
    },
    model: {
      title: 'Core Engine Classes & PostgreSQL Tables',
      subtitle: 'Key data structures verified from algorithm-engine/include/ and backend/src/migrations/001_init.sql.',
      entities: [
        {
          name: 'Graph / Node / Edge',
          kind: 'C++17 Class',
          fields: ['Node: id, lat, lon', 'Edge: to, distance_m, baseSpeed', 'trafficFactor, blocked: bool', 'Adjacency list vector<vector<Edge>>'],
          relationNote: 'Warm in RAM across requests',
        },
        {
          name: 'SpatialIndex',
          kind: 'C++17 Class',
          fields: ['gridSize_: 200 × 200', 'minLat/maxLat, minLon/maxLon', 'cells_: vector<Cell>', 'nearestNode(lat, lon): int'],
          relationNote: 'Fast map-click node snapping',
        },
        {
          name: 'MaxFlow & MinCut',
          kind: 'C++17 Algorithms',
          fields: ['Dinic level graph BFS', 'Blocking flow DFS', 'Residual graph reachability', 'Bottleneck edge list'],
          relationNote: 'Evacuation capacity analysis',
        },
        {
          name: 'Operational Tables',
          kind: 'PostgreSQL 17',
          fields: ['emergencies & ambulances', 'hospitals (bed registry)', 'traffic_events & road_events', 'evacuation_scenarios & algorithm_runs'],
          relationNote: 'Persisted by Express REST routes',
        },
      ],
    },
  },

  'smart-library-system-cpp': {
    slug: 'smart-library-system-cpp',
    useCase: {
      systemTitle: 'Smart Library CLI (C++17)',
      subtitle: 'Interactive terminal workflows wired cleanly through LibraryService and repository classes.',
      actors: [
        { id: 'librarian', label: 'Librarian / User', side: 'left' },
        { id: 'jsonfiles', label: 'JSON Data Files', side: 'right' },
      ],
      useCases: [
        { id: 'add', label: 'Add New Book', sublabel: 'Menu 1' },
        { id: 'list', label: 'List Books & Availability', sublabel: 'Menu 2' },
        { id: 'borrow', label: 'Borrow Book (Create Loan)', sublabel: 'Menu 3' },
        { id: 'return', label: 'Return Book', sublabel: 'Menu 4' },
        { id: 'persist', label: 'Read / Write JSON Storage', sublabel: 'IStorage → JsonStorage' },
      ],
      relations: [
        { from: 'librarian', to: 'add', type: 'association' },
        { from: 'librarian', to: 'list', type: 'association' },
        { from: 'librarian', to: 'borrow', type: 'association' },
        { from: 'librarian', to: 'return', type: 'association' },
        { from: 'add', to: 'persist', type: 'include' },
        { from: 'list', to: 'persist', type: 'include' },
        { from: 'borrow', to: 'persist', type: 'include' },
        { from: 'return', to: 'persist', type: 'include' },
        { from: 'persist', to: 'jsonfiles', type: 'association' },
      ],
    },
    workflow: {
      title: 'Layered Borrow-Book Execution Flow',
      subtitle: 'Demonstrates separation between CLI I/O, business rules, repository access, and JSON persistence.',
      steps: [
        {
          id: '1',
          stage: 'STEP 01',
          layer: 'Entry / DI',
          title: 'Wire Dependencies',
          detail: 'main.cpp constructs shared_ptr<IStorage> (JsonStorage) and injects it into BookRepository and LoanRepository.',
          io: 'Polymorphic DI',
        },
        {
          id: '2',
          stage: 'STEP 02',
          layer: 'CLI Menu',
          title: 'Capture Borrow Input',
          detail: 'Reads loanId, bookId, userId, borrowDate, and dueDate from std::cin inside the interactive loop.',
          io: 'User params',
        },
        {
          id: '3',
          stage: 'STEP 03',
          layer: 'Service Layer',
          title: 'LibraryService.borrowBook',
          detail: 'Constructs a Loan object and coordinates both repositories sequentially without touching JSON directly.',
          io: 'Domain call',
        },
        {
          id: '4',
          stage: 'STEP 04',
          layer: 'Repositories',
          title: 'Persist Loan & Toggle Flag',
          detail: 'LoanRepository appends loan record; BookRepository flips book.available to false via IStorage.',
          io: 'books/loans.json',
        },
      ],
    },
    model: {
      title: 'C++17 OOP Class Architecture',
      subtitle: 'Clean 4-layer decomposition verified from include/ and src/ directories.',
      entities: [
        {
          name: 'IStorage / JsonStorage',
          kind: 'Interface + Impl',
          fields: ['+ read(filename): json', '+ write(filename, data): void', 'Uses nlohmann/json header'],
          relationNote: 'Decouples storage from repos',
        },
        {
          name: 'Book / Loan / User',
          kind: 'Domain Models',
          fields: ['Book: id, title, author, category, available', 'Loan: loanId, bookId, userId, borrowDate, dueDate', 'User: model + scaffolded repo'],
          relationNote: 'Serialized cleanly to data/*.json',
        },
        {
          name: 'BookRepository & LoanRepository',
          kind: 'Repository Layer',
          fields: ['storage: shared_ptr<IStorage>', 'addBook / getAllBooks', 'updateAvailability(bookId, bool)', 'addLoan(loan)'],
          relationNote: 'UserRepository present (CLI TBD)',
        },
        {
          name: 'LibraryService',
          kind: 'Service Layer',
          fields: ['bookRepository&', 'loanRepository&', 'addBook / listBooks', 'borrowBook / returnBook'],
          relationNote: 'Single entry point for CLI',
        },
      ],
    },
  },

  'event-notification-system': {
    slug: 'event-notification-system',
    useCase: {
      systemTitle: 'Spring Boot Event Notification System',
      subtitle: 'Decoupled publisher–subscriber notification flow using Spring Application Events and @Async.',
      actors: [
        { id: 'client', label: 'REST Client', side: 'left' },
        { id: 'email', label: 'Email Service (Log)', side: 'right' },
        { id: 'sms', label: 'SMS Service (Log)', side: 'right' },
      ],
      useCases: [
        { id: 'place', label: 'Place Order (REST API)', sublabel: 'POST /orders/place' },
        { id: 'publish', label: 'Publish OrderPlacedEvent', sublabel: 'ApplicationEventPublisher' },
        { id: 'listen', label: 'Handle Event Async', sublabel: '@Async @EventListener' },
        { id: 'notify-e', label: 'Dispatch Email Notice', sublabel: 'Simulated console output' },
        { id: 'notify-s', label: 'Dispatch SMS Notice', sublabel: 'Simulated console output' },
      ],
      relations: [
        { from: 'client', to: 'place', type: 'association' },
        { from: 'place', to: 'publish', type: 'include' },
        { from: 'publish', to: 'listen', type: 'include' },
        { from: 'listen', to: 'notify-e', type: 'include' },
        { from: 'listen', to: 'notify-s', type: 'include' },
        { from: 'notify-e', to: 'email', type: 'association' },
        { from: 'notify-s', to: 'sms', type: 'association' },
      ],
    },
    workflow: {
      title: 'Asynchronous Event-Driven Pipeline',
      subtitle: 'HTTP response returns immediately while notifications execute off-thread via @EnableAsync.',
      steps: [
        {
          id: '1',
          stage: 'STEP 01',
          layer: 'Controller',
          title: 'POST /orders/place',
          detail: 'OrderController receives email and phone query params on Embedded Tomcat (port 8080).',
          io: 'HTTP POST',
        },
        {
          id: '2',
          stage: 'STEP 02',
          layer: 'Service',
          title: 'Generate Order ID',
          detail: 'OrderService generates a UUID orderId with zero direct dependency on EmailService or SmsService.',
          io: 'UUID string',
        },
        {
          id: '3',
          stage: 'STEP 03',
          layer: 'Event Bus',
          title: 'Publish OrderPlacedEvent',
          detail: 'ApplicationEventPublisher emits OrderPlacedEvent(orderId, email, phone) and immediately returns 200 OK.',
          io: 'In-process Event',
        },
        {
          id: '4',
          stage: 'STEP 04',
          layer: 'Listener (@Async)',
          title: 'Async Fan-Out Dispatch',
          detail: 'NotificationListener picks up the event on a background thread and invokes EmailService & SmsService.',
          io: 'Console-logged',
        },
      ],
    },
    model: {
      title: 'Spring Components & Event Payload',
      subtitle: 'Every class verified directly under com.saurabh.notification.',
      entities: [
        {
          name: 'OrderController',
          kind: '@RestController',
          fields: ['@RequestMapping("/orders")', '@PostMapping("/place")', 'Params: email, phone', 'Returns ResponseEntity<String>'],
        },
        {
          name: 'OrderService',
          kind: '@Service',
          fields: ['publisher: ApplicationEventPublisher', 'placeOrder(email, phone): String', 'Generates UUID orderId'],
          relationNote: 'Zero coupling to notif services',
        },
        {
          name: 'OrderPlacedEvent',
          kind: 'Event DTO',
          fields: ['orderId: String', 'email: String', 'phone: String', 'Getters only (constructor init)'],
        },
        {
          name: 'NotificationListener',
          kind: '@Component (@Async)',
          fields: ['emailService: EmailService', 'smsService: SmsService', '@Async @EventListener', 'handleOrderPlaced(event)'],
          relationNote: 'Simulated stdout delivery',
        },
      ],
    },
  },

  heartify: {
    slug: 'heartify',
    useCase: {
      systemTitle: 'Heartify Screening & Prevention App',
      subtitle: 'Team-built Flask + Scikit-learn prototype. Saurabh developed the HTML/CSS/JS frontend templates.',
      actors: [
        { id: 'user', label: 'End User', side: 'left' },
        { id: 'ml', label: 'RandomForest Model', side: 'right' },
      ],
      useCases: [
        { id: 'assess', label: 'Submit 21 Health Indicators', sublabel: '/predict form / AJAX' },
        { id: 'scale', label: 'Scale Input Vector', sublabel: 'scaler.pkl (NumPy)' },
        { id: 'infer', label: 'Generate Screening Result', sublabel: 'model.pkl inference' },
        { id: 'prevent', label: 'Browse Prevention Guides', sublabel: 'Diet, BP, Exercise, Stress' },
        { id: 'dir', label: 'View Cardiologist Directory', sublabel: 'Top Indian hospitals' },
      ],
      relations: [
        { from: 'user', to: 'assess', type: 'association' },
        { from: 'user', to: 'prevent', type: 'association' },
        { from: 'user', to: 'dir', type: 'association' },
        { from: 'assess', to: 'scale', type: 'include' },
        { from: 'scale', to: 'infer', type: 'include' },
        { from: 'infer', to: 'ml', type: 'association' },
      ],
    },
    workflow: {
      title: '21-Feature ML Screening Pipeline',
      subtitle: 'Request flow from the 3-column HTML form through Flask 3.1 scaling and RandomForest inference.',
      steps: [
        {
          id: '1',
          stage: 'STEP 01',
          layer: 'Frontend UI',
          title: 'Health Questionnaire',
          detail: 'User completes Medical Conditions, Lifestyle Factors, and Healthcare Access fields (21 total inputs).',
          io: 'Form POST / AJAX',
        },
        {
          id: '2',
          stage: 'STEP 02',
          layer: 'Flask Server',
          title: 'Cast FEATURE_SPECS',
          detail: 'app.py casts each indicator (int/float) into an ordered NumPy array matching training feature order.',
          io: 'np.array [1×21]',
        },
        {
          id: '3',
          stage: 'STEP 03',
          layer: 'Preprocessing',
          title: 'Feature Scaling',
          detail: 'Pre-fitted serialized scaler.pkl normalizes numeric and categorical values identically to training.',
          io: 'Scaled vector',
        },
        {
          id: '4',
          stage: 'STEP 04',
          layer: 'Inference',
          title: 'Model Result + Guidance',
          detail: 'RandomForestClassifier (model.pkl) outputs binary screening message; returns JSON (AJAX) or Jinja HTML.',
          io: 'Educational output',
        },
      ],
    },
    model: {
      title: 'Feature Groups & Artifact Modules',
      subtitle: 'Verified from Heartify/app.py and repository template inventory.',
      entities: [
        {
          name: 'Medical & Biometric Inputs',
          kind: 'Feature Group',
          fields: ['HighBP, HighChol, CholCheck', 'BMI (float), Stroke, Diabetes', 'GenHlth, MentHlth, PhysHlth', 'DiffWalk'],
        },
        {
          name: 'Lifestyle & Access Inputs',
          kind: 'Feature Group',
          fields: ['Smoker, PhysActivity', 'Fruits, Veggies, HvyAlcoholConsump', 'AnyHealthcare, NoDocbcCost', 'Sex, Age, Education, Income'],
        },
        {
          name: 'Serialized ML Artifacts',
          kind: 'Pickle Artifacts',
          fields: ['scaler.pkl (feature scaler)', 'model.pkl (RandomForestClassifier)', 'accuracy.txt (98.28% logged)', 'Not clinically validated'],
          relationNote: 'Academic demo only',
        },
        {
          name: 'Flask Templates (11 Pages)',
          kind: 'Frontend (My Role)',
          fields: ['homepage & user_interface2', 'diet, blood-pressure, stress-management', 'physical-activity, types, prevation', 'cardiologist, login, menu_content'],
        },
      ],
    },
  },
};
