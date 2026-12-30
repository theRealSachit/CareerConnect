//experiment 1 server.js
const EventEmitter = require('events');

// 1. Custom EventEmitter that triggers "greet" and "exit"
class MyEmitter extends EventEmitter {}
const emitter = new MyEmitter();

emitter.on('greet', (name) => {
  console.log(`Hello, ${name}! Welcome to Node.js Events.`);
});

emitter.on('exit', () => {
  console.log('Exit event triggered. Goodbye!');
});

console.log('=== Part 1: Custom EventEmitter ===');
emitter.emit('greet', 'sachit');
emitter.emit('exit');

// 2. Simulate DOM-like event handling in Node.js
class MockButton extends EventEmitter {
  click() {
    this.emit('click', {
      target: 'SubmitBtn',
      time: new Date().toLocaleTimeString(),
    });
  }
}

const submitBtn = new MockButton();
submitBtn.on('click', (event) => {
  console.log(`Button "${event.target}" clicked at ${event.time}`);
});

console.log('\n=== Part 2: DOM-like Event Handling ===');
submitBtn.click();

// 3. Visualize the event loop
console.log('\n=== Part 3: Event Loop ===');
console.log('Sync start');

setTimeout(() => {
  console.log('setTimeout callback (Timers phase)');
}, 0);

setImmediate(() => {
  console.log('setImmediate callback (Check phase)');
});

process.nextTick(() => {
  console.log('process.nextTick callback (runs before I/O & timers)');
});

console.log('Sync end');