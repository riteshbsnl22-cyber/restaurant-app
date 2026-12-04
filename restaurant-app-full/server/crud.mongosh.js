// Run:  mongosh "mongodb://localhost:27017/restaurantDB" --file crud.mongosh.js
use("restaurantDB");

// ---------- CREATE ----------
db.menu.insertMany([
  { name: "Broccoli Pie", description: "A green pie with an earthy crust", price: 12.99 },
  { name: "Eggplant Smoothie", description: "A purple shake with an earthy quake", price: 5.99 },
  { name: "Watermelon Sushi", description: "A red roll with atmospheric sweetness", price: 8.99 },
  { name: "Beet Burger", description: "A deep-red patty on a toasted bun", price: 10.49 },
  { name: "Carrot Soup", description: "A warm, silky soup with ginger", price: 6.49 },
  { name: "Pumpkin Pasta", description: "Ribbons of pasta in pumpkin cream", price: 11.25 },
]);
db.customers.insertOne({ name: "Asha Rao", mobile: "9876543210", address: "12 Lake Road, Bhubaneswar" });
db.orders.insertOne({ customerName: "Asha Rao", mobile: "9876543210", foodItem: "Broccoli Pie", quantity: 2, address: "12 Lake Road, Bhubaneswar", totalAmount: 25.98 });

// ---------- READ ----------
printjson(db.menu.find({}, { _id: 0, name: 1, price: 1 }).toArray());
printjson(db.orders.find().toArray());

// ---------- UPDATE ----------
db.menu.updateOne({ name: "Eggplant Smoothie" }, { $set: { price: 6.49 } });
db.orders.updateOne({ mobile: "9876543210" }, { $set: { quantity: 3, totalAmount: 38.97 } });

// ---------- DELETE ----------
db.menu.deleteOne({ name: "Carrot Soup" });
db.orders.deleteMany({ mobile: "9876543210" });
