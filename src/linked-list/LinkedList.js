import Node from "./Node.js";

class LinkedList {
    constructor() {
        this.head = null;
        this.length = 0;
    }
    isEmpty() {
        return this.head === null;
    }
    size() {
        return this.length;
    }
    prepend(data) {
        const newNode = new Node(data);

        newNode.next = this.head;

        this.head = newNode;

        this.length++;
    }
    append(data) {
        const newNode = new Node(data);

        if (this.head === null) {
            this.head = newNode;
        } else {
            let current = this.head;

            while (current.next !== null) {
                current = current.next;
            }

            current.next = newNode;
        }

        this.length++;
    }
    find(value) {
        let current = this.head;

        while (current !== null) {
            if (current.data === value) {
                return current;
            }

            current = current.next;
        }

        return null;
    }
    get(index) {
        if (index < 0 || index >= this.length) {
            return undefined;
        }

        let current = this.head;
        let count = 0;

        while (count < index) {
            current = current.next;
            count++;
        } 

        return current.data;
    }
    insertAt(index, data){
        if(index < 0 || index > this.length){
            return false;
        }
        if(index === 0){
            this.prepend(data);
            return true;
        }

        const newNode = new Node(data);

        let current = this.head;

        for (let i = 0; i < index - 1; i++) {
            current = current.next;
        }
        newNode.next = current.next;
        current.next = newNode;
        this.length++;
        return true;
    }

    removeAt(index) {
        if (index < 0 || index >= this.length) {
            return undefined;
        }

        if (index === 0) {
            const removedNode = this.head;

            this.head = this.head.next;

            this.length--;

            return removedNode.data;
        }

        let current = this.head;

        for (let i = 0; i < index - 1; i++) {
            current = current.next;
        }

        const removedNode = current.next;

        current.next = removedNode.next;

        this.length--;

        return removedNode.data;
    }

    remove(data) {
        if (this.head === null) {
        return undefined;
        }

        if (this.head.data === data) {
            const removedData = this.head.data;

            this.head = this.head.next;

            this.length--;

            return removedData;
        }

        let current = this.head;

        while (current.next !== null && current.next.data !== data) {
            current = current.next;
        }

        if (current.next === null) {
            return undefined;
        }

        const removedNode = current.next;

        current.next = removedNode.next;

        this.length--;

        return removedNode.data;
    }

    clear() {
        this.head = null;
        this.length = 0;
    }

    toArray() {
        const result = [];

        let current = this.head;

        while (current !== null) {
            result.push(current.data);

            current = current.next;
        }

        return result;
    }

    print() {
        let current = this.head;

        while (current !== null) {
            console.log(current.data);
            current = current.next;
        }
    }

}

export default LinkedList;