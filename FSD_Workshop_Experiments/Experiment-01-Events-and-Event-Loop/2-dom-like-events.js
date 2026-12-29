// Simulate DOM-like event handling in Node.js
// Run: node 2-dom-like-events.js
const EventEmitter = require('events');

class FakeElement {
  constructor(tagName, parent = null) {
    this.tagName = tagName;
    this.parent = parent;
    this.emitter = new EventEmitter();
  }

  addEventListener(type, listener) {
    this.emitter.on(type, listener);
  }

  removeEventListener(type, listener) {
    this.emitter.off(type, listener);
  }

  // Runs listeners on this element, then bubbles up through its parents
  dispatchEvent(type, detail = {}) {
    const event = {
      type,
      detail,
      target: this,
      stopped: false,
      stopPropagation() { this.stopped = true; }
    };

    let element = this;
    while (element && !event.stopped) {
      event.currentTarget = element;
      element.emitter.emit(type, event);
      element = element.parent;
    }
  }
}

const form = new FakeElement('form');
const button = new FakeElement('button', form);
const input = new FakeElement('input', form);

const onButtonClick = event => console.log(`Clicked <${event.target.tagName}>`);
button.addEventListener('click', onButtonClick);

form.addEventListener('click', event => {
  console.log(`<${event.currentTarget.tagName}> received a click from <${event.target.tagName}>`);
});

input.addEventListener('input', event => {
  console.log(`Input value: ${event.detail.value}`);
  event.stopPropagation();
});
form.addEventListener('input', () => console.log('This line is never printed'));

console.log('--- click bubbles from button to form ---');
button.dispatchEvent('click');

console.log('--- input event stops at the input ---');
input.dispatchEvent('input', { value: 'Hello Node' });

console.log('--- after removing the button listener ---');
button.removeEventListener('click', onButtonClick);
button.dispatchEvent('click');
