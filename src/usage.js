const PrinterQueue = require("./index");

// Example usage
const printer = new PrinterQueue();

// Add jobs to the printer queue
printer.addJob("Document1", 10);
printer.addJob("Document2", 5);
printer.addJob("Document3", 15);

// Show queue
printer.printQueue();
printer.processJobs();
printer.printQueue();

// Add jobs
printer.addJob("Alice", 3);
printer.addJob("Bob", 5);
printer.addJob("Charlie", 2);

// Show queue
printer.printQueue();

// Process jobs
printer.processJobs();
printer.processJobs();

// Show remaining queue
printer.printQueue();

// Process remaining
printer.processJobs();
printer.processJobs(); // should show empty case
