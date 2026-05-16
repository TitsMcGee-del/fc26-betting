const { performance } = require('perf_hooks');

const simulateDelay = () => new Promise(r => setTimeout(r, 10));

const mockDbOriginal = {
  reads: 0,
  ref: (path) => ({
    once: async (event) => {
      mockDbOriginal.reads++;
      await simulateDelay();
      if (path === 'outright_bets') return { val: () => mockBets };
      if (path.includes('credits')) return { val: () => 1000 };
      return { val: () => null };
    },
    push: () => ({ key: Math.random().toString(36).substr(2, 9) })
  })
};

const mockDbOptimized = {
  reads: 0,
  ref: (path) => ({
    once: async (event) => {
      mockDbOptimized.reads++;
      await simulateDelay();
      if (path === 'outright_bets') return { val: () => mockBets };
      if (path.includes('credits')) return { val: () => 1000 };
      return { val: () => null };
    },
    push: () => ({ key: Math.random().toString(36).substr(2, 9) })
  })
};

const mockFirebase = { database: () => ({ ref: () => ({ push: () => ({ key: Math.random().toString(36).substr(2, 9) }) }) }) };

const mockBets = {};
for (let i = 0; i < 100; i++) {
  mockBets[`user${i}`] = { teamId: i < 5 ? 'winner123' : 'loser456', stake: 100, odds: 2.0 };
}

async function originalSettle(db, firebase) {
  const winnerId = 'winner123';
  const winnerTeam = { name: 'Winners FC' };
  const betsSnap = await db.ref('outright_bets').once('value');
  const allBets = betsSnap.val() || {};
  const updates = {};

  for (const [user, bet] of Object.entries(allBets)) {
    const isWinner = bet.teamId === winnerId;
    const payout = isWinner ? bet.stake * parseFloat(bet.odds) : 0;

    const userSnap = await db.ref(`users/${user}/credits`).once('value');
    const currentCredits = userSnap.val() || 0;

    if (isWinner) {
      updates[`users/${user}/credits`] = currentCredits + payout;
      const notifKey = firebase.database().ref(`notifications/${user}`).push().key;
      updates[`notifications/${user}/${notifKey}`] = `WON`;
    } else {
      const notifKey = firebase.database().ref(`notifications/${user}`).push().key;
      updates[`notifications/${user}/${notifKey}`] = `LOST`;
    }

    updates[`outright_history/${user}/${Date.now()}`] = { won: isWinner };
  }
}

async function optimizedSettle(db, firebase) {
  const winnerId = 'winner123';
  const winnerTeam = { name: 'Winners FC' };
  const betsSnap = await db.ref('outright_bets').once('value');
  const allBets = betsSnap.val() || {};
  const updates = {};

  const winners = Object.entries(allBets).filter(([_, bet]) => bet.teamId === winnerId);
  const creditPromises = winners.map(([user]) => db.ref(`users/${user}/credits`).once('value').then(s => ({ user, credits: s.val() || 0 })));
  const userCredits = await Promise.all(creditPromises);
  const creditsMap = Object.fromEntries(userCredits.map(c => [c.user, c.credits]));

  for (const [user, bet] of Object.entries(allBets)) {
    const isWinner = bet.teamId === winnerId;
    const payout = isWinner ? bet.stake * parseFloat(bet.odds) : 0;

    if (isWinner) {
      const currentCredits = creditsMap[user] || 0;
      updates[`users/${user}/credits`] = currentCredits + payout;
      const notifKey = firebase.database().ref(`notifications/${user}`).push().key;
      updates[`notifications/${user}/${notifKey}`] = `WON`;
    } else {
      const notifKey = firebase.database().ref(`notifications/${user}`).push().key;
      updates[`notifications/${user}/${notifKey}`] = `LOST`;
    }

    updates[`outright_history/${user}/${Date.now()}`] = { won: isWinner };
  }
}

async function run() {
  const t0 = performance.now();
  await originalSettle(mockDbOriginal, mockFirebase);
  const t1 = performance.now();
  console.log(`Original Time: ${(t1 - t0).toFixed(2)}ms, Reads: ${mockDbOriginal.reads}`);

  const t2 = performance.now();
  await optimizedSettle(mockDbOptimized, mockFirebase);
  const t3 = performance.now();
  console.log(`Optimized Time: ${(t3 - t2).toFixed(2)}ms, Reads: ${mockDbOptimized.reads}`);
}

run();
