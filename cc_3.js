// Customer Records Tracker: Managing Clients with Arrays and Objects
// This program stores, updates, and displays customer records.

const customers = [
  {
    name: "Maria Lopez",
    email: "maria.lopez@example.com",
    purchases: ["Notebook", "Pens", "Desk Organizer"]
  },
  {
    name: "James Carter",
    email: "james.carter@example.com",
    purchases: ["Laptop Stand", "Wireless Mouse"]
  },
  {
    name: "Aisha Patel",
    email: "aisha.patel@example.com",
    purchases: ["Coffee Mug", "Planner", "Sticky Notes"]
  }
];

customers.push({
  name: "Daniel Kim",
  email: "daniel.kim@example.com",
  purchases: ["Keyboard", "USB Cable"]
});

customers.shift();

customers[0].email = "james.carter.updated@example.com";

customers[1].purchases.push("Calendar");

console.log("Customer Records Tracker");
console.log("------------------------");

customers.forEach((customer) => {
  console.log(`Name: ${customer.name}`);
  console.log(`Email: ${customer.email}`);
  console.log(`Total Purchases: ${customer.purchases.length}`);
  console.log("------------------------");
});
