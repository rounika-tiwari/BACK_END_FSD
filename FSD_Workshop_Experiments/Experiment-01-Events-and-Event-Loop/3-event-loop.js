// Visualize the event loop with setTimeout, setImmediate and process.nextTick
// Run: node 3-event-loop.js
const fs = require('fs');

console.log('1. Synchronous code: start');

setTimeout(() => console.log('   Timers phase: setTimeout'), 0);
setImmediate(() => console.log('   Check phase: setImmediate'));
Promise.resolve().then(() => console.log('4. Microtask: Promise.then'));
process.nextTick(() => console.log('3. process.nextTick (before promises)'));

// The order of setTimeout and setImmediate above can change between runs.
// Inside an I/O callback, setImmediate always runs first, because the
// check phase comes straight after the poll phase.
fs.readFile(__filename, () => {
  console.log('--- inside an I/O callback ---');
  setTimeout(() => console.log('c. setTimeout'), 0);
  setImmediate(() => console.log('b. setImmediate'));
  process.nextTick(() => console.log('a. process.nextTick'));
});

console.log('2. Synchronous code: end');
