const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("js-library-theme");

function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode",
  );
  themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
}

setTheme(savedTheme === "light" ? "light" : "dark");
themeToggle.addEventListener("click", () => {
  const nextTheme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("js-library-theme", nextTheme);
  setTheme(nextTheme);
});

/* =========================================================================
   PROJECT DATA
   -------------------------------------------------------------------------
   Each group = one curriculum section (or tier). Each item:
     t     title
     d     difficulty 1–5
     s     one-line summary
     built true once the folder exists  ← flip this when you finish a project

  Folder name is generated as:  Section-<section number>/<NN>-<slug of title>
  e.g.  Section-02/01-personal-profile-generator/index.html
  Rename `id` or `t` and the link changes with it, so keep folders in sync.
   To add a project later, just push a new object into the right items array
   (or add a whole new group). Nothing else needs editing.
   ========================================================================= */
const GROUPS = [
  {
    id: "s02",
    name: "Fundamentals — values, operators, conditions",
    items: [
      {
        t: "Personal Profile Generator",
        d: 1,
        s: "Variables, strings and template literals.",
        built: true,
      },
      {
        t: "Grade Calculator",
        d: 1,
        s: "Totals, average and multi-branch grading.",
        built: true,
      },
      {
        t: "Simple Calculator",
        d: 1,
        s: "Five operators plus invalid-input handling.",
        built: false,
      },
      {
        t: "BMI Analyzer",
        d: 1,
        s: "Two inputs, conditional health categories.",
        built: false,
      },
      {
        t: "Shopping Bill Generator",
        d: 2,
        s: "Prices, quantities, discount and tax.",
        built: false,
      },
      {
        t: "ATM Simulator",
        d: 2,
        s: "Balance, deposit, withdraw and refusal rules.",
        built: false,
      },
      {
        t: "Electricity Bill Calculator",
        d: 2,
        s: "Tiered rates based on consumption.",
        built: false,
      },
      {
        t: "Student Result System",
        d: 2,
        s: "Grades plus performance classification.",
        built: false,
      },
      {
        t: "Personal Finance Decision System",
        d: 3,
        s: "Capstone: you design the financial rules.",
        built: false,
      },
      {
        t: "Smart Ticket Booking System",
        d: 3,
        s: "Independence challenge: cinema pricing engine.",
        built: false,
      },
    ],
  },

  {
    id: "s03",
    name: "Functions, objects and arrays",
    items: [
      {
        t: "Personal Profile Generator",
        d: 1,
        s: "Same idea, now with objects and functions.",
        built: false,
      },
      {
        t: "Grade Calculator",
        d: 1,
        s: "Make the calculation logic reusable.",
        built: false,
      },
      {
        t: "Simple Calculator",
        d: 2,
        s: "Split input, calculation and result.",
        built: false,
      },
      {
        t: "Shopping Cart Calculator",
        d: 2,
        s: "Product objects, totals and stock limits.",
        built: false,
      },
      {
        t: "Student Management System",
        d: 2,
        s: "Averages, top and bottom performers.",
        built: false,
      },
      {
        t: "Bank Account Simulator",
        d: 3,
        s: "Change object state through methods.",
        built: false,
      },
      {
        t: "Inventory Management System",
        d: 3,
        s: "Stock, sales and inventory value.",
        built: false,
      },
      {
        t: "Mini Library Management System",
        d: 4,
        s: "Borrow, return, search, availability.",
        built: false,
      },
      {
        t: "Personal Expense Tracker",
        d: 4,
        s: "Category totals against a budget.",
        built: false,
      },
      {
        t: "Mini Management System",
        d: 4,
        s: "Capstone: pick your own domain.",
        built: false,
      },
      {
        t: "Mini Store Management Engine",
        d: 5,
        s: "Mastery: products, purchases, bills, analysis.",
        built: false,
      },
    ],
  },

  {
    id: "s07",
    name: "DOM, events and state",
    items: [
      {
        t: "Interactive Counter",
        d: 1,
        s: "The event → state → UI cycle.",
        built: false,
      },
      {
        t: "Dynamic Profile Card",
        d: 1,
        s: "Change and reset displayed information.",
        built: false,
      },
      {
        t: "Number Guessing Game",
        d: 2,
        s: "Score, highscore, win and lose states.",
        built: false,
      },
      {
        t: "Modal Component",
        d: 2,
        s: "Escape key, overlay, multiple triggers.",
        built: false,
      },
      {
        t: "Interactive Quiz Game",
        d: 3,
        s: "Questions, scoring, result, restart.",
        built: false,
      },
      {
        t: "Two-Player Dice Game",
        d: 3,
        s: "Turn switching and hold logic.",
        built: false,
      },
      {
        t: "Multi-Step Form",
        d: 3,
        s: "Steps, validation and confirmation.",
        built: false,
      },
      {
        t: "Mini Game Hub",
        d: 4,
        s: "Three games sharing one structure.",
        built: false,
      },
      {
        t: "Interactive Dashboard",
        d: 4,
        s: "Many controls, one source of truth.",
        built: false,
      },
      {
        t: "Browser Game",
        d: 4,
        s: "Capstone: your own game, your own rules.",
        built: false,
      },
      {
        t: "Challenge Arena",
        d: 5,
        s: "Mastery: random challenges, attempts, highscore.",
        built: false,
      },
    ],
  },

  {
    id: "s09",
    name: "Data structures, strings and modern syntax",
    items: [
      {
        t: "Smart Contact Formatter",
        d: 1,
        s: "Destructuring, optional chaining, nullish.",
        built: false,
      },
      {
        t: "Unique Username Checker",
        d: 1,
        s: "Sets and duplicate detection.",
        built: false,
      },
      {
        t: "Student Grade Analyzer",
        d: 2,
        s: "Statistics over nested student data.",
        built: false,
      },
      {
        t: "Expense Category Tracker",
        d: 2,
        s: "Maps and Sets for category totals.",
        built: false,
      },
      {
        t: "Word Frequency Analyzer",
        d: 2,
        s: "Count words with a Map.",
        built: false,
      },
      {
        t: "Product Catalog Manager",
        d: 3,
        s: "Choose the structure the operations need.",
        built: false,
      },
      {
        t: "Smart User Profile System",
        d: 3,
        s: "Incomplete data that never crashes.",
        built: false,
      },
      {
        t: "Data Structure Playground",
        d: 3,
        s: "Array vs Object vs Set vs Map, argued.",
        built: false,
      },
      {
        t: "Text Intelligence Tool",
        d: 4,
        s: "Full paragraph analysis in one tool.",
        built: false,
      },
      {
        t: "Data Analyzer",
        d: 4,
        s: "Capstone: justify every structure choice.",
        built: false,
      },
    ],
  },

  {
    id: "s10",
    name: "Functions in depth — closures and HOFs",
    items: [
      {
        t: "Smart Calculator Engine",
        d: 2,
        s: "Functions passed around as values.",
        built: false,
      },
      {
        t: "Notification System",
        d: 2,
        s: "Callbacks and default parameters.",
        built: false,
      },
      {
        t: "Discount Factory",
        d: 2,
        s: "Functions that return functions.",
        built: false,
      },
      {
        t: "User Permission Manager",
        d: 3,
        s: "Custom permission rules as callbacks.",
        built: false,
      },
      {
        t: "Private Counter System",
        d: 2,
        s: "Independent counters via closures.",
        built: false,
      },
      {
        t: "Private Bank Account",
        d: 3,
        s: "Closure-based private balance.",
        built: false,
      },
      {
        t: "Function-Based Game Engine",
        d: 4,
        s: "Behaviour injected from outside.",
        built: false,
      },
      {
        t: "Session Manager",
        d: 4,
        s: "Login state nobody can reach into.",
        built: false,
      },
      {
        t: "Configurable Data Processor",
        d: 4,
        s: "The caller supplies the behaviour.",
        built: false,
      },
      {
        t: "Private Business Management System",
        d: 5,
        s: "Capstone: architecture built on closures.",
        built: false,
      },
    ],
  },

  {
    id: "s11",
    name: "Working with arrays",
    items: [
      {
        t: "Student Result Analyzer",
        d: 1,
        s: "map, filter, reduce and find in anger.",
        built: false,
      },
      {
        t: "Expense Analyzer",
        d: 2,
        s: "Category totals and spending limits.",
        built: false,
      },
      {
        t: "Product Catalog Manager",
        d: 2,
        s: "Search, filter, sort, inventory value.",
        built: false,
      },
      {
        t: "Shopping Cart Analyzer",
        d: 2,
        s: "Subtotals, discounts, shipping rules.",
        built: false,
      },
      {
        t: "Student Management System",
        d: 3,
        s: "Class averages and rankings.",
        built: false,
      },
      {
        t: "Bank Transaction Analyzer",
        d: 3,
        s: "Deposits, withdrawals, balance, stats.",
        built: false,
      },
      {
        t: "E-Commerce Analytics Dashboard",
        d: 4,
        s: "Top customer, top product, average order.",
        built: false,
      },
      {
        t: "Data Processing Engine",
        d: 4,
        s: "Reusable across any dataset.",
        built: false,
      },
      {
        t: "Personal Finance Analyzer",
        d: 4,
        s: "Answers real questions about records.",
        built: false,
      },
      {
        t: "Mini Bankist Data Engine",
        d: 5,
        s: "Capstone: decomposed banking data core.",
        built: false,
      },
    ],
  },

  {
    id: "s12",
    name: "Numbers, dates and timers",
    items: [
      {
        t: "Advanced Calculator",
        d: 1,
        s: "Rounding, remainder, numeric validation.",
        built: false,
      },
      {
        t: "Bill Splitter",
        d: 1,
        s: "Tip, split and sensible rounding.",
        built: false,
      },
      {
        t: "Age & Date Calculator",
        d: 2,
        s: "Days lived, days until next birthday.",
        built: false,
      },
      {
        t: "Subscription Tracker",
        d: 2,
        s: "Active, expired and expiring soon.",
        built: false,
      },
      {
        t: "Expense Date Analyzer",
        d: 3,
        s: "Monthly totals with formatted output.",
        built: false,
      },
      {
        t: "Stopwatch & Timer",
        d: 3,
        s: "Accurate state transitions, not just digits.",
        built: false,
      },
      {
        t: "Event Countdown App",
        d: 3,
        s: "Live countdown with a reached state.",
        built: false,
      },
      {
        t: "Bankist Date & Transaction System",
        d: 4,
        s: "Dates layered onto the banking engine.",
        built: false,
      },
      {
        t: "Personal Finance Dashboard",
        d: 4,
        s: "Balance, categories and date filters.",
        built: false,
      },
      {
        t: "Smart Event & Subscription Manager",
        d: 5,
        s: "Capstone: dates from data to display.",
        built: false,
      },
    ],
  },

  {
    id: "s13",
    name: "Advanced DOM and page interaction",
    items: [
      {
        t: "Interactive Counter",
        d: 1,
        s: "Limits, edge cases and visual states.",
        built: false,
      },
      {
        t: "Dynamic Todo List",
        d: 2,
        s: "New items behave exactly like old ones.",
        built: false,
      },
      {
        t: "Modal Component System",
        d: 2,
        s: "One system driving many modals.",
        built: false,
      },
      {
        t: "Advanced Tabs Component",
        d: 2,
        s: "Multiple groups, keyboard support.",
        built: false,
      },
      {
        t: "Accordion / FAQ",
        d: 2,
        s: "Smooth open-close, one panel at a time.",
        built: false,
      },
      {
        t: "Image Gallery",
        d: 3,
        s: "Thumbnails, arrows, keyboard, counter.",
        built: false,
      },
      {
        t: "Sticky Navigation Website",
        d: 3,
        s: "Smooth scroll with an active link.",
        built: false,
      },
      {
        t: "Scroll Animation Website",
        d: 4,
        s: "Reveals, lazy images, intersection observers.",
        built: false,
      },
      {
        t: "Advanced Image Slider",
        d: 4,
        s: "Indicators, looping, several sliders per page.",
        built: false,
      },
      {
        t: "Modern Interactive Banking Website",
        d: 5,
        s: "Capstone: your own Bankist, your own way.",
        built: false,
      },
    ],
  },

  {
    id: "s14",
    name: "Object-oriented JavaScript",
    items: [
      {
        t: "Student Management System",
        d: 1,
        s: "Classes, methods and getters.",
        built: false,
      },
      {
        t: "Bank Account Simulator",
        d: 2,
        s: "Sensitive state nobody can poke at.",
        built: false,
      },
      {
        t: "Shopping Cart System",
        d: 2,
        s: "Objects that talk to other objects.",
        built: false,
      },
      {
        t: "Game Character System",
        d: 2,
        s: "Base character and specialised types.",
        built: false,
      },
      {
        t: "Vehicle Management System",
        d: 3,
        s: "Inheritance put to real use.",
        built: false,
      },
      {
        t: "Employee Management System",
        d: 3,
        s: "Deciding what should not be inherited.",
        built: false,
      },
      {
        t: "Private Expense Manager",
        d: 4,
        s: "Encapsulated internals, clean surface.",
        built: false,
      },
      {
        t: "Quiz / Game Engine",
        d: 4,
        s: "You design the object relationships.",
        built: false,
      },
      {
        t: "Library Management System",
        d: 4,
        s: "Who owns each operation?",
        built: false,
      },
      {
        t: "Mini Banking Platform",
        d: 5,
        s: "Capstone: your own entity architecture.",
        built: false,
      },
    ],
  },

  {
    id: "s15",
    name: "Maps, geolocation and persistence",
    items: [
      {
        t: "Location Finder",
        d: 1,
        s: "Geolocation with loading and error states.",
        built: false,
      },
      {
        t: "Map Marker Explorer",
        d: 2,
        s: "Integrating an external library.",
        built: false,
      },
      {
        t: "Workout Form",
        d: 2,
        s: "Input → validate → create data.",
        built: false,
      },
      {
        t: "Workout Object Manager",
        d: 2,
        s: "OOP around workout records.",
        built: false,
      },
      {
        t: "Workout List + Map",
        d: 3,
        s: "Keeping list and map in sync.",
        built: false,
      },
      {
        t: "Persistent Workout Tracker",
        d: 3,
        s: "Save to localStorage and restore.",
        built: false,
      },
      {
        t: "Travel Journal",
        d: 3,
        s: "Entries pinned to real places.",
        built: false,
      },
      {
        t: "Fitness Activity Map",
        d: 4,
        s: "Several activity types, different fields.",
        built: false,
      },
      {
        t: "Outdoor Activity Dashboard",
        d: 4,
        s: "Architecture first, aesthetics later.",
        built: false,
      },
      {
        t: "Map-Based Activity App",
        d: 5,
        s: "Capstone: your own concept, not Mapty.",
        built: false,
      },
    ],
  },

  {
    id: "s16",
    name: "Asynchronous JavaScript",
    items: [
      {
        t: "Async Message Simulator",
        d: 1,
        s: "Loading, success, failure, retry.",
        built: false,
      },
      {
        t: "API Data Viewer",
        d: 2,
        s: "Request → response → interface.",
        built: false,
      },
      {
        t: "API Search Application",
        d: 2,
        s: "Empty, no-result and error states.",
        built: false,
      },
      {
        t: "Country Information Explorer",
        d: 2,
        s: "Search and render live API data.",
        built: false,
      },
      {
        t: "Multi-Step Data Explorer",
        d: 3,
        s: "One result decides the next request.",
        built: false,
      },
      {
        t: "Async Dashboard",
        d: 3,
        s: "Sequential or parallel? You decide.",
        built: false,
      },
      {
        t: "API Comparison Tool",
        d: 4,
        s: "Several sources, partial failures handled.",
        built: false,
      },
      {
        t: "Async Task Manager",
        d: 4,
        s: "Pending, running, failed, retried.",
        built: false,
      },
      {
        t: "Real-World API Application",
        d: 4,
        s: "Pick an API worth building around.",
        built: false,
      },
      {
        t: "Async Data Explorer",
        d: 5,
        s: "Capstone: chained and parallel work together.",
        built: false,
      },
    ],
  },

  {
    id: "s17",
    name: "Modules, tooling and clean code",
    items: [
      {
        t: "Modular Greeting App",
        d: 1,
        s: "Named and default exports, module scope.",
        built: false,
      },
      {
        t: "Modular Calculator",
        d: 1,
        s: "Operations, validation, formatting split up.",
        built: false,
      },
      {
        t: "Product Catalog Manager",
        d: 2,
        s: "Data, logic and UI in separate files.",
        built: false,
      },
      {
        t: "Modular Expense Tracker",
        d: 3,
        s: "State, calculation and render modules.",
        built: false,
      },
      {
        t: "Modular Quiz Game",
        d: 3,
        s: "A controller coordinating the modules.",
        built: false,
      },
      {
        t: "API Data Dashboard",
        d: 3,
        s: "API module, UI module, error module.",
        built: false,
      },
      {
        t: "Modular Task Management App",
        d: 4,
        s: "No single file doing everything.",
        built: false,
      },
      {
        t: "Modern NPM-Based Application",
        d: 4,
        s: "package.json, scripts, a real dependency.",
        built: false,
      },
      {
        t: "Refactoring Challenge",
        d: 4,
        s: "Clean up a mess without changing behaviour.",
        built: false,
      },
      {
        t: "Modular Application Architecture",
        d: 5,
        s: "Capstone: answer the ten design questions.",
        built: false,
      },
    ],
  },

  {
    id: "s18",
    name: "MVC and data-driven applications",
    items: [
      {
        t: "Recipe Viewer",
        d: 2,
        s: "API logic kept apart from rendering.",
        built: false,
      },
      {
        t: "Recipe Search App",
        d: 2,
        s: "Search, results and result counts.",
        built: false,
      },
      {
        t: "Recipe Pagination System",
        d: 3,
        s: "Reusable, not tied to recipes.",
        built: false,
      },
      {
        t: "Recipe Bookmark Manager",
        d: 3,
        s: "Persist and restore bookmarks.",
        built: false,
      },
      {
        t: "MVC Recipe Application",
        d: 4,
        s: "Model, view and controller, properly split.",
        built: false,
      },
      {
        t: "Recipe Planner",
        d: 4,
        s: "A weekly plan built from saved recipes.",
        built: false,
      },
      {
        t: "Recipe Collection Manager",
        d: 4,
        s: "Custom uploads and categories.",
        built: false,
      },
      {
        t: "Recipe Analytics Dashboard",
        d: 4,
        s: "Transform and summarise a dataset.",
        built: false,
      },
      {
        t: "Full Recipe Platform",
        d: 5,
        s: "Hash routing, uploads, every UI state.",
        built: false,
      },
      {
        t: "Modern Data-Driven Application",
        d: 5,
        s: "Capstone: new domain, your architecture.",
        built: false,
      },
    ],
  },

  {
    id: "rw",
    name: "Real-world applications",
    items: [
      {
        t: "Personal Bookmark Manager",
        d: 2,
        s: "Tier 1 · tags, favourites, persistence.",
        built: false,
      },
      {
        t: "Daily Habit Tracker",
        d: 2,
        s: "Tier 1 · streaks, history, statistics.",
        built: false,
      },
      {
        t: "Flashcard Learning App",
        d: 2,
        s: "Tier 1 · shuffle, progress, categories.",
        built: false,
      },
      {
        t: "Personal Journal",
        d: 2,
        s: "Tier 1 · entries, moods, search.",
        built: false,
      },
      {
        t: "Job Application Tracker",
        d: 3,
        s: "Tier 2 · pipeline statuses and stats.",
        built: false,
      },
      {
        t: "Inventory & Sales Manager",
        d: 3,
        s: "Tier 2 · stock, revenue, low-stock alerts.",
        built: false,
      },
      {
        t: "Personal Finance Dashboard",
        d: 3,
        s: "Tier 2 · budgets, trends, recurring items.",
        built: false,
      },
      {
        t: "Recipe Meal Planner",
        d: 3,
        s: "Tier 2 · weekly plans and ingredient lists.",
        built: false,
      },
      {
        t: "Study Planner",
        d: 3,
        s: "Tier 2 · deadlines, priorities, sessions.",
        built: false,
      },
      {
        t: "Country Explorer",
        d: 3,
        s: "Tier 3 · public API, favourites, neighbours.",
        built: false,
      },
      {
        t: "GitHub Profile Explorer",
        d: 3,
        s: "Tier 3 · repos, languages, search history.",
        built: false,
      },
      {
        t: "Weather Intelligence Dashboard",
        d: 3,
        s: "Tier 3 · forecast, favourites, conversions.",
        built: false,
      },
      {
        t: "Public API Explorer",
        d: 4,
        s: "Tier 3 · send requests, inspect responses.",
        built: false,
      },
      {
        t: "Movie Watchlist",
        d: 3,
        s: "Tier 3 · search, watchlist, sorting.",
        built: false,
      },
      {
        t: "Event Management Platform",
        d: 4,
        s: "Tier 4 · registration, capacity, countdowns.",
        built: false,
      },
      {
        t: "Learning Management System",
        d: 5,
        s: "Tier 4 · students, instructors, progress.",
        built: false,
      },
      {
        t: "E-Commerce Store",
        d: 5,
        s: "Tier 4 · cart, wishlist, checkout, vanilla JS.",
        built: false,
      },
      {
        t: "Travel Planning Application",
        d: 5,
        s: "Tier 4 · trips, activities, budget, weather.",
        built: false,
      },
      {
        t: "Customer Support Ticket System",
        d: 5,
        s: "Tier 5 · priorities, assignment, dashboard.",
        built: false,
      },
      {
        t: "Personal Productivity OS",
        d: 5,
        s: "Tier 5 · tasks, habits, goals that interact.",
        built: false,
      },
      {
        t: "Restaurant Reservation System",
        d: 5,
        s: "Tier 5 · slots, capacity, no double booking.",
        built: false,
      },
      {
        t: "Social Media Mini Platform",
        d: 5,
        s: "Tier 5 · feed, likes, comments, notifications.",
        built: false,
      },
      {
        t: "Real-Time-Like Chat Application",
        d: 5,
        s: "Tier 5 · simulated messaging, swappable backend.",
        built: false,
      },
      {
        t: "Personal Operating Dashboard",
        d: 5,
        s: "Tier 5 · loosely coupled feature modules.",
        built: false,
      },
      {
        t: "Your SaaS Application",
        d: 5,
        s: "Tier 5 · the ultimate pre-framework build.",
        built: false,
      },
    ],
  },

  {
    id: "pf",
    name: "Portfolio track",
    items: [
      {
        t: "Personal Knowledge Vault",
        d: 3,
        s: "Notes, tags and bookmarks in one tool.",
        built: false,
      },
      {
        t: "Personal Finance Command Center",
        d: 3,
        s: "Heavy data processing behind the UI.",
        built: false,
      },
      {
        t: "Developer Job Hunt Dashboard",
        d: 4,
        s: "A reusable pipeline interface.",
        built: false,
      },
      {
        t: "GitHub Developer Analytics",
        d: 4,
        s: "Your own developer score algorithm.",
        built: false,
      },
      {
        t: "Smart Travel Planner",
        d: 4,
        s: "Trips that recalculate when dates change.",
        built: false,
      },
      {
        t: "Freelance Project Management System",
        d: 5,
        s: "Clients, projects, tasks, invoices.",
        built: false,
      },
      {
        t: "Online Learning Platform",
        d: 5,
        s: "Nested progress that stays consistent.",
        built: false,
      },
      {
        t: "E-Commerce Operations Platform",
        d: 5,
        s: "Storefront plus admin, swappable data source.",
        built: false,
      },
      {
        t: "Real Estate Property Explorer",
        d: 5,
        s: "Saved searches and side-by-side comparison.",
        built: false,
      },
      {
        t: "Signature JavaScript Application",
        d: 5,
        s: "The one project that proves the rest.",
        built: false,
      },
    ],
  },
];

/* ---------------------------------------------------------------- render */

const pad = (n) => String(n).padStart(2, "0");
const slug = (t) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const sectionName = (id) =>
  id.startsWith("s") ? `Section-${id.slice(1)}` : `Section-${id.toUpperCase()}`;
const folder = (g, item, i) =>
  `${sectionName(g.id)}/${pad(i + 1)}-${slug(item.t)}`;

const groupsEl = document.getElementById("groups");
const countEl = document.getElementById("count");
let filters = { q: "", status: "all", level: 0 };

const all = GROUPS.flatMap((g) => g.items);
const doneTotal = all.filter((p) => p.built).length;

document.getElementById("sTotal").textContent = all.length;
document.getElementById("sDone").textContent = doneTotal;
document.getElementById("sLeft").textContent = all.length - doneTotal;
document.getElementById("sGroups").textContent = GROUPS.length;
const pct = Math.round((doneTotal / all.length) * 100);
document.getElementById("topBar").style.width = pct + "%";
document.getElementById("topPct").textContent = pct + "%";
document.getElementById("footNote").textContent =
  `${doneTotal} of ${all.length} projects built`;

function matches(item) {
  if (filters.status === "done" && !item.built) return false;
  if (filters.status === "todo" && item.built) return false;
  if (filters.level === 1 && item.d > 2) return false;
  if (filters.level === 3 && item.d !== 3) return false;
  if (filters.level === 4 && item.d < 4) return false;
  if (filters.q) {
    const hay = (item.t + " " + item.s).toLowerCase();
    if (!hay.includes(filters.q)) return false;
  }
  return true;
}

function meter(d) {
  let out = '<span class="meter" title="Difficulty ' + d + ' of 5">';
  for (let i = 1; i <= 5; i++) out += `<i class="${i <= d ? "on" : ""}"></i>`;
  return out + "</span>";
}

function card(g, item, i) {
  const dir = folder(g, item, i);
  const tag = item.built ? "a" : "div";
  const href = item.built
    ? ` href="${dir}/index.html" target="_blank" rel="noopener noreferrer"`
    : "";
  const foot = item.built
    ? '<span>Open project</span><span class="arrow">&rarr;</span>'
    : "<span>Not built yet</span><span>&middot;</span>";
  return `<${tag} class="proj ${item.built ? "done" : "todo"}"${href}>
    <div class="proj-top"><span>${g.id.toUpperCase()} / ${pad(i + 1)}</span>${meter(item.d)}</div>
    <h3>${item.t}</h3>
    <p>${item.s}</p>
    <div class="proj-foot">${foot}</div>
  </${tag}>`;
}

function render() {
  let shown = 0;
  const html = GROUPS.map((g) => {
    const rows = g.items
      .map((item, i) => (matches(item) ? card(g, item, i) : ""))
      .filter(Boolean);
    if (!rows.length) return "";
    shown += rows.length;
    const built = g.items.filter((p) => p.built).length;
    return `<section class="group">
      <div class="group-head">
        <span class="group-id">${g.id.toUpperCase()}</span>
        <h2>${g.name}</h2>
        <span class="group-prog">${built} / ${g.items.length} built</span>
      </div>
      <div class="cards">${rows.join("")}</div>
    </section>`;
  }).join("");

  groupsEl.innerHTML =
    html || '<p class="empty">No projects match these filters.</p>';
  countEl.textContent = `${shown} shown`;
}

function bindSeg(id, key, cast) {
  document.getElementById(id).addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    [...e.currentTarget.children].forEach((b) =>
      b.setAttribute("aria-pressed", "false"),
    );
    btn.setAttribute("aria-pressed", "true");
    filters[key] = cast(btn.dataset[key]);
    render();
  });
}

bindSeg("statusSeg", "status", (v) => v);
bindSeg("levelSeg", "level", (v) => Number(v));

document.getElementById("q").addEventListener("input", (e) => {
  filters.q = e.target.value.trim().toLowerCase();
  render();
});

render();
