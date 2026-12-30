// Experiment 7: MongoDB Setup (studentDB & students collection)
// MongoDB Shell script (run in mongosh, not with node)

db = db.getSiblingDB("studentDB");

if (!db.getCollectionNames().includes("students")) {
  db.createCollection("students");
  print("Collection 'students' created in studentDB.");
} else {
  print("Collection 'students' already exists in studentDB.");
}

print("Current DB: " + db.getName());
print("Collections:");
printjson(db.getCollectionNames());