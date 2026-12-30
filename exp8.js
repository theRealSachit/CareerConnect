//experiment 8 server.js
db = db.getSiblingDB("studentDB");


db.students.insertMany([
  { name: "Aarav", age: 21, course: "CSE" },
  { name: "Neha", age: 19, course: "IT" },
  { name: "Kabir", age: 22, course: "CSE" },
  { name: "Priya", age: 20, course: "ECE" },
  { name: "Rohan", age: 23, course: "ME" }
]);
print("=== CREATE: Inserted 5 students ===");


print("\n=== READ: Students with age > 20 ===");
printjson(db.students.find({ age: { $gt: 20 } }).toArray());

db.students.updateOne(
  { name: "Neha" },
  { $set: { age: 21, course: "CSE" } }
);
print("\n=== UPDATE: Updated Neha ===");

db.students.deleteOne({ name: "Rohan" });
print("\n=== DELETE: Deleted Rohan ===");

print("\n=== FINAL RECORDS ===");
printjson(db.students.find().toArray());