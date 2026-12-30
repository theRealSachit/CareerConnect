//experiment 9 server.js
const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
const PORT = 3007;
const MONGO_URI = 'mongodb://127.0.0.1:27017';
const DB_NAME = 'studentDB';
const COLLECTION_NAME = 'students';

app.use(express.json());

const client = new MongoClient(MONGO_URI);
let studentsCollection;

function isValidObjectId(id) {
  return /^[0-9a-fA-F]{24}$/.test(id);
}

app.get('/', (req, res) => {
  res.json({
    message: 'Exp 9 - Express + MongoDB REST API running',
    endpoints: [
      'GET /students',
      'GET /students/:id',
      'POST /students',
      'PUT /students/:id',
      'DELETE /students/:id',
    ],
  });
});

// GET all students
app.get('/students', async (req, res) => {
  try {
    const students = await studentsCollection.find({}).toArray();
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET student by ID
app.get('/students/:id', async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    return res.status(400).json({ error: 'Invalid student ID' });
  }
  try {
    const student = await studentsCollection.findOne({ _id: new ObjectId(id) });
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.status(200).json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create student
app.post('/students', async (req, res) => {
  try {
    const { name, age, course } = req.body || {};
    if (!name || age === undefined || !course) {
      return res.status(400).json({ error: 'name, age, and course are required' });
    }
    const newStudent = {
      name: String(name).trim(),
      age: Number(age),
      course: String(course).trim(),
    };
    if (!newStudent.name || Number.isNaN(newStudent.age) || !newStudent.course) {
      return res.status(400).json({ error: 'Invalid name, age, or course value' });
    }
    const result = await studentsCollection.insertOne(newStudent);
    res.status(201).json({
      message: 'Student created',
      _id: result.insertedId,
      student: { _id: result.insertedId, ...newStudent },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update student by ID
app.put('/students/:id', async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    return res.status(400).json({ error: 'Invalid student ID' });
  }
  try {
    const { name, age, course } = req.body || {};
    const updates = {};
    if (name !== undefined) {
      const trimmedName = String(name).trim();
      if (!trimmedName) return res.status(400).json({ error: 'name cannot be empty' });
      updates.name = trimmedName;
    }
    if (age !== undefined) {
      const parsedAge = Number(age);
      if (Number.isNaN(parsedAge)) {
        return res.status(400).json({ error: 'age must be a valid number' });
      }
      updates.age = parsedAge;
    }
    if (course !== undefined) {
      const trimmedCourse = String(course).trim();
      if (!trimmedCourse) return res.status(400).json({ error: 'course cannot be empty' });
      updates.course = trimmedCourse;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'Provide at least one field to update' });
    }

    const result = await studentsCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: updates }
    );
    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.status(200).json({ message: 'Student updated', updated: updates });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE student by ID
app.delete('/students/:id', async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    return res.status(400).json({ error: 'Invalid student ID' });
  }
  try {
    const result = await studentsCollection.deleteOne({ _id: new ObjectId(id) });
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.status(200).json({ message: 'Student deleted', deletedId: id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

async function startServer() {
  try {
    await client.connect();
    const db = client.db(DB_NAME);
    studentsCollection = db.collection(COLLECTION_NAME);
    console.log(`Connected to MongoDB (${DB_NAME}.${COLLECTION_NAME})`);

    app.listen(PORT, () => {
      console.log(`Exp 9 API running at http://localhost:${PORT}/students`);
    });
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  }
}

startServer();