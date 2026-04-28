// Implementation of a Queue data structure and a PrinterQueue class that utilizes the Queue
class Queue {
  constructor() {
    // Implementation for initializing the queue
    this.items = {};
    this.head = 0;
    this.tail = 0;
  }

  enqueue(item) {
    // Implementation for adding an item to the queue
    this.items[this.tail] = item;
    this.tail++;
  }
  dequeue(item) {
    // Implementation for removing an item from the queue
    if (this.isEmpty()) {
      return null;
    }
    const newItem = this.items[this.head];
    delete this.items[this.head];
    this.head++;
    return newItem;
  }

  peek() {
    // Implementation for peeking at the front item of the queue
    if (this.isEmpty()) {
      return null;
    }
    return this.items[this.head];
  }

  isEmpty() {
    // Implementation for checking if the queue is empty
    return this.head === this.tail;
  }
}

class PrinterQueue {
  constructor() {
    this.queue = new Queue();
  }
  addJob(name, pages) {
    // Implementation for adding jobs to the queue
    const job = { name, pages };
    this.queue.enqueue(job);
  }

  processJobs() {
    // Implementation for processing jobs
    while (!this.queue.isEmpty()) {
      const job = this.queue.dequeue();
      console.log(`Processing job: ${job.name} with ${job.pages} pages`);
    }
  }

  printQueue() {
    // Implementation for printing the queue
    console.log("Current queue:");
    for (let i = this.queue.head; i < this.queue.tail; i++) {
      console.log(
        `- ${this.queue.items[i].name}: ${this.queue.items[i].pages} pages`,
      );
    }
  }
}

// Export the PrinterQueue class for use in other modules
module.exports = PrinterQueue;
