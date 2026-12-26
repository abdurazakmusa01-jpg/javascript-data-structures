class Queue {
    constructor() {
        this.items = [];
        this.frontIndex = 0;
    }
    enqueue(value) {
        this.items.push(value);
    }

    dequeue() {
        if (this.isEmpty()) {
            return undefined;
        }
    const removedItem = this.items[this.frontIndex];
        this.frontIndex++;

        if (this.isEmpty()) {
            this.clear();

        }
        return removedItem;
    }
    front(){
        if(this.isEmpty()){
            return undefined;
        }
        return this.items[this.frontIndex];

    }

    rear(){
        if(this.isEmpty()){
            return undefined;
        }
        return this.items[this.items.length - 1];
    }

    isEmpty() {
        return this.frontIndex >= this.items.length;
    }

    size() {
        return this.items.length - this.frontIndex;
    }
    clear() {
        this.items = [];
        this.frontIndex = 0;
    }
}
export default Queue;