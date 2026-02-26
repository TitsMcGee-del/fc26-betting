
const vm = require('vm');
const fs = require('fs');

// --- Mock Environment ---

const mockLocalStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {}
};

const mockDocument = {
  documentElement: {
    getAttribute: () => null,
    setAttribute: () => {},
    removeAttribute: () => {}
  },
  getElementById: (id) => ({
    style: {},
    classList: { add: () => {}, remove: () => {}, toggle: () => {} },
    innerHTML: '',
    value: '',
    appendChild: () => {},
    setAttribute: () => {},
    addEventListener: () => {}
  }),
  querySelectorAll: () => [],
  createElement: () => ({ style: {}, textContent: '' }),
  addEventListener: () => {}
};

// Mock Firebase
let onceCallCount = 0;
const dbData = {
  history: { user1: { bet1: { stake: 10 } } },
  parlays: { user1: { parlay1: { stake: 20 } } },
  'history/TestUser': { bet1: { stake: 10 } },
  'parlays/TestUser': { parlay1: { stake: 20 } },
  bets: {},
  users: {},
  teams: {},
  matches: {}
};

const listeners = {}; // path -> callback

const mockDb = {
  ref: (path) => ({
    on: (event, callback) => {
      // console.log(`[MockDB] on('${event}') registered for path: ${path}`);
      listeners[path] = callback;
      // Trigger immediately with initial data
      const val = () => dbData[path] || {};
      callback({ val, key: path }); // simulate snapshot
    },
    once: (event, callback) => {
      onceCallCount++;
      // console.log(`[MockDB] once('${event}') called for path: ${path}`);
      const val = () => dbData[path] || {};
      const snap = { val };
      if (callback) callback(snap);
      return Promise.resolve(snap);
    },
    push: () => ({ key: 'mockKey' }),
    update: () => Promise.resolve(),
    set: () => Promise.resolve(),
    remove: () => Promise.resolve()
  })
};

const mockFirebase = {
  initializeApp: () => {},
  database: () => mockDb
};

// --- Execution Context ---

const context = {
  firebase: mockFirebase,
  document: mockDocument,
  window: { onload: null },
  localStorage: mockLocalStorage,
  location: { reload: () => {} },
  console: console,
  setTimeout: setTimeout,
  setInterval: setInterval,
  clearInterval: clearInterval,
  alert: (msg) => console.log(`[Alert] ${msg}`),
  confirm: () => true,
  prompt: () => '10'
};

// Load the script
const code = fs.readFileSync('temp_app.js', 'utf8');

try {
  vm.createContext(context);
  vm.runInContext(code, context);

  // Setup Test Scenario
  console.log("Script loaded. Setting up test scenario...");

  // Simulate User Login
  context.currentUser = 'TestUser';
  context.isAdmin = false; // Test User path first

  // Call initListeners
  console.log("Calling initListeners() as User...");
  context.initListeners();

  // Verify 'once' call count
  console.log(`'once' call count after initListeners (User): ${onceCallCount}`);

  if (onceCallCount === 0) {
    console.log("SUCCESS: No 'once' calls detected for User listeners.");
  } else {
    console.log("FAILURE: 'once' calls detected!");
  }

  // Test Admin path
  // Reset listeners and count
  for (const key in listeners) delete listeners[key];
  onceCallCount = 0;
  context.isAdmin = true;

  console.log("Calling initListeners() as Admin...");
  context.initListeners();

  console.log(`'once' call count after initListeners (Admin): ${onceCallCount}`);

  if (onceCallCount === 0) {
      console.log("SUCCESS: No 'once' calls detected for Admin listeners.");
  } else {
      console.log("FAILURE: 'once' calls detected in Admin path!");
  }

  // Verify Renders happened (by checking if listeners are attached)
  // We can't easily check if render functions were called since they are internal to the context,
  // unless we mock them before runInContext. But they are defined in the script.
  // However, if the code runs without error and attaches listeners without 'once', we are good.

  if (listeners['history/TestUser'] && listeners['parlays/TestUser']) {
      console.log("User listeners attached correctly.");
  } else {
      console.log("Missing User listeners!");
  }

  if (listeners['history'] && listeners['parlays']) {
      console.log("Admin listeners attached correctly.");
  } else {
      console.log("Missing Admin listeners!");
  }

} catch (e) {
  console.error("Error executing script:", e);
  process.exit(1);
}
