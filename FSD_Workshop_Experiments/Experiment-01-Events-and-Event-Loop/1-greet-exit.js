// Custom EventEmitter that triggers "greet" or "exit"
// Run: node 1-greet-exit.js greet Rohan
//      node 1-greet-exit.js exit
const EventEmitter = require('events');

class AppEmitter extends EventEmitter {}
const app = new AppEmitter();

app.on('greet', name => {
  console.log(`Hello, ${name}! Welcome to Node.js.`);
});

// once() runs its listener only the first time the event is emitted
app.once('exit', () => {
  console.log('Goodbye! Exiting the program.');
});

const [eventName, name = 'Student'] = process.argv.slice(2);

if (!eventName) {
  // No argument: show both events
  app.emit('greet', name);
  app.emit('exit');
} else if (!app.emit(eventName, name)) {
  // emit() returns false when the event has no listeners
  console.log(`Unknown event "${eventName}". Use "greet" or "exit".`);
  process.exitCode = 1;
}
