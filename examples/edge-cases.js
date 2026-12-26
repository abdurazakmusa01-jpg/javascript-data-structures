
import {
    Stack,
    Queue,
    LinkedList
} from "../src/index.js";

// STACK TESTING

console.log("\n===== STACK TESTING =====");

const stack = new Stack();

// Test 1: Empty stack
console.log("Is empty:", stack.isEmpty());

// Test 2: Remove from empty stack
console.log("Pop empty stack:", stack.pop());

// Test 3: Add one element
stack.push(100);

console.log("Peek:", stack.peek());
console.log("Size:", stack.size());

// Test 4: Remove the only element
console.log("Removed:", stack.pop());
console.log("Is empty now:", stack.isEmpty());



 // ========================
 // QUEUE TESTING
 // ========================

console.log("\n===== QUEUE TESTING =====");

const queue = new Queue();

// Test 1: Empty queue
console.log("Is empty:", queue.isEmpty());

// Test 2: Remove from empty queue
console.log("Dequeue empty queue:", queue.dequeue());

// Test 3: Add one element
queue.enqueue(200);

console.log("Front:", queue.front());
console.log("Rear:", queue.rear());
console.log("Size:", queue.size());

// Test 4: Remove the only element
console.log("Removed:", queue.dequeue());
console.log("Is empty now:", queue.isEmpty());


 // ========================
 // LINKED LIST TESTING
 // ========================

console.log("\n===== LINKED LIST TESTING =====");

const list = new LinkedList();

// Test 1: Empty list
console.log("Is empty:", list.isEmpty());

// Test 2: Invalid index
console.log("Get invalid index:", list.get(5));

// Test 3: Insert elements
list.append(10);
list.append(20);
list.append(30);

console.log("Original list:", list.toArray());

// Test 4: Insert at invalid position
console.log("Invalid insertion:", list.insertAt(10, 50));

// Test 5: Remove at invalid position
console.log("Invalid removal:", list.removeAt(10));

// Test 6: Remove existing element
console.log("Removed:", list.remove(20));

console.log("Final list:", list.toArray());
console.log("Final size:", list.size());
