function calcStrengthOriginal(hist) {
  if (!hist) return 0;
  const arr = Array.isArray(hist) ? hist : Object.values(hist);
  const nums = arr.filter(x => x !== '-' && !isNaN(parseFloat(x))).map(Number);
  if (nums.length === 0) return 0;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

function calcStrengthOptimized(hist) {
  if (!hist) return 0;
  const arr = Array.isArray(hist) ? hist : Object.values(hist);
  let sum = 0;
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    const val = arr[i];
    if (val !== '-') {
      const num = parseFloat(val);
      if (!isNaN(num)) {
        sum += num;
        count++;
      }
    }
  }
  return count === 0 ? 0 : sum / count;
}

const mockHistories = [];
for (let i = 0; i < 1000; i++) {
    mockHistories.push([
        (Math.random() * 10).toFixed(1),
        (Math.random() * 10).toFixed(1),
        '-',
        (Math.random() * 10).toFixed(1),
        '-'
    ]);
}

const iters = 100000;

let start1 = performance.now();
for (let i = 0; i < iters; i++) {
    calcStrengthOriginal(mockHistories[i % mockHistories.length]);
}
let end1 = performance.now();
console.log(`Original: ${(end1 - start1).toFixed(2)}ms`);

let start2 = performance.now();
for (let i = 0; i < iters; i++) {
    calcStrengthOptimized(mockHistories[i % mockHistories.length]);
}
let end2 = performance.now();
console.log(`Optimized: ${(end2 - start2).toFixed(2)}ms`);
