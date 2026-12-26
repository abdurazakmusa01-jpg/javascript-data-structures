
import {
    Stack,
    Queue,
    LinkedList
} from "../src/index.js";

// 1. STACK

console.log("STACK");

const stack = new Stack()

stack.push(10);
stack.push(20);
stack.push(30);

console.log("Top element:", stack.peek());
console.log("Removed element:", stack.pop());
console.log("New top:", stack.peek());
console.log("Stack size:", stack.size());


// 2. QUEUE

console.log("QUEUE");

const queue = new Queue();

queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);

console.log("Front element:", queue.front());
console.log("Removed element:", queue.dequeue());
console.log("New front:", queue.front());
console.log("Queue size:", queue.size());


// 3. LINKED LIST

console.log("LINKED LIST");

const list = new LinkedList();

list.append(10);
list.append(20);
list.append(30);

console.log("Original list:", list.toArray());

list.insertAt(1, 15);

console.log("After insertion:", list.toArray());

list.remove(20);

console.log("After removal:", list.toArray());

console.log("List size:", list.size());
