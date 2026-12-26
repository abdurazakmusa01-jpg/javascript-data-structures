
# Project Architecture

## 1. Overview

This project implements three fundamental data structures
using JavaScript classes and modules.

The three data structures are:

1. Stack
2. Queue
3. Linked List

## 2. Architecture Structure

The project is divided into three main parts:

### Source Code (src)

Contains the implementation of the data structures.

- stack/Stack.js: Implements Stack operations.
- queue/Queue.js: Implements Queue operations.
- linked-list/Node.js: Defines a Node.
- linked-list/LinkedList.js: Implements Linked List operations.
- index.js: Exports all three data structures.

### Examples (examples)

Contains example programs demonstrating how to use
the implemented data structures.

- usage.js: Demonstrates Stack, Queue, and Linked List.

### Documentation (docs)

Contains project documentation.

- architecture.md: Explains the project organization.

## 3. Data Structure Design

### Stack

Stack uses an array to store elements.

It follows the LIFO principle.

Operations:
- push(): Adds an element.
- pop(): Removes the top element.
- peek(): Returns the top element.
- isEmpty(): Checks whether the stack is empty.
- size(): Returns the number of elements.
- clear(): Removes all elements.

### Queue

Queue uses an array and a frontIndex
to manage its elements.

It follows the FIFO principle.

Operations:
- enqueue(): Adds an element at the rear.
- dequeue(): Removes the front element.
- front(): Returns the front element.
- rear(): Returns the rear element.
- isEmpty(): Checks whether the queue is empty.
- size(): Returns the number of elements.
- clear(): Removes all elements.

### Linked List

Linked List consists of connected nodes.

Each node contains:
- data
- next (reference to the next node)

The list maintains:
- head
- length

Operations include insertion, searching,
removal, and traversal.

## 4. Module Communication

The example application imports the data structure
classes through src/index.js.

The index.js file exports Stack, Queue,
and LinkedList from their individual modules.

## 5. Execution Flow

1. The user runs examples/usage.js.
2. The example imports the data structures.
3. The classes create their respective objects.
4. Operations are performed on those objects.
5. Results are displayed in the terminal.

## 6. Conclusion

The architecture separates implementation,
examples, and documentation.

This organization improves readability,
reusability, and maintainability.
