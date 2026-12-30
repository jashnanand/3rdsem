const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// Connect to MongoDB (using lowercase 'studentDB')
mongoose
  .connect('mongodb://localhost:27017/studentDB')
  .then(() => console.log('MongoDB connected to studentDB'))
  .catch((err) => console.log('MongoDB error:', err.message));

// Student Schema and Model
const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  course: String,
});

const Student = mongoose.model('Student', studentSchema, 'students');

// Home route to display data on localhost:5000
app.get('/', async (req, res) => {
  try {
    const students = await Student.find();
    
    let rows = students.map(s => `
      <tr>
        <td>${s.name || 'N/A'}</td>
        <td>${s.age || 'N/A'}</td>
        <td>${s.course || 'N/A'}</td>
      </tr>
    `).join('');

    res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Student Records</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 40px; }
          table { border-collapse: collapse; width: 60%; }
          th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
          th { background-color: #f4f4f4; }
        </style>
      </head>
      <body>
        <h2>Students from studentDB</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Course</th>
            </tr>
          </thead>
          <tbody>
            ${rows.length > 0 ? rows : '<tr><td colspan="3">No students found in collection.</td></tr>'}
          </tbody>
        </table>
      </body>
      </html>
    `);
  } catch (err) {
    res.status(500).send('Error fetching students: ' + err.message);
  }
});

// Get all students (API)
app.get('/students', async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// Get one student by ID
app.get('/students/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(400).json({ message: 'Invalid id' });
  }
});

// Add a new student
app.post('/students', async (req, res) => {
  const student = await Student.create(req.body);
  res.status(201).json(student);
});

// Update a student
app.put('/students/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(400).json({ message: 'Invalid id' });
  }
});

// Delete a student
app.delete('/students/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted', student });
  } catch (err) {
    res.status(400).json({ message: 'Invalid id' });
  }
});

app.listen(5000, () => console.log('Server running on http://localhost:5000'));
