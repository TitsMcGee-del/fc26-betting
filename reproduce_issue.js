
// Mock Firebase
const dbData = {
  history: { user1: { bet1: { stake: 10 } } },
  parlays: { user1: { parlay1: { stake: 20 } } }
};

let onceCallCount = 0;

const mockDb = {
  ref: (path) => ({
    on: (event, callback) => {
      // Simulate immediate callback with current data
      const val = () => {
        // Simple mock data retrieval
        if (path === 'history') return dbData.history;
        if (path === 'parlays') return dbData.parlays;
        return {};
      };
      callback({ val });
    },
    once: (event, callback) => {
      onceCallCount++;
      const val = () => {
        if (path === 'history') return dbData.history;
        if (path === 'parlays') return dbData.parlays;
        return {};
      };
      callback({ val });
    }
  })
};

const globalMatches = {};
function renderAdminBetHistory() {}
function renderAnalytics() {}
function renderActiveParlays() {}

// The problematic pattern from index.html (Admin part)
function initListenersPattern() {
  const histRef = mockDb.ref('history');
  const parlaysRef = mockDb.ref('parlays');

  histRef.on('value', s => {
    const h = s.val();
    parlaysRef.once('value', p => {
      renderAdminBetHistory(h, p.val(), globalMatches);
      renderAnalytics(h);
    });
  });

  parlaysRef.on('value', s => {
    const p = s.val();
    histRef.once('value', h => {
      renderAdminBetHistory(h.val(), p, globalMatches);
      renderActiveParlays(p, globalMatches);
    });
  });
}

console.log("Running reproduction script...");
initListenersPattern();
console.log(`'once' called ${onceCallCount} times.`);

if (onceCallCount >= 2) {
  console.log("ISSUE REPRODUCED: 'once' was called multiple times, indicating redundant fetches.");
} else {
  console.log("ISSUE NOT REPRODUCED.");
}
