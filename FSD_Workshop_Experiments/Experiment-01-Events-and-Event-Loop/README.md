# Experiment 1 - Events and the Event Loop

No packages are needed.

```
node 1-greet-exit.js greet Rohan
node 1-greet-exit.js exit
node 2-dom-like-events.js
node 3-event-loop.js
```

1. **Greet and exit:** a custom `EventEmitter` runs a listener for the event named on the command line.
2. **DOM-like events:** `addEventListener`, `removeEventListener`, bubbling and `stopPropagation` built on `EventEmitter`.
3. **Event loop:** synchronous code runs first, then `process.nextTick`, then promises, then timers and `setImmediate`.
