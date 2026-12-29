// Insert, find, update and delete on studentDB.students
const { MongoClient } = require('mongodb');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';

const sampleStudents = [
  { rollNo: 101, name: 'Aarav', age: 19, course: 'CSE' },
  { rollNo: 102, name: 'Diya', age: 21, course: 'IT' },
  { rollNo: 103, name: 'Kabir', age: 22, course: 'ECE' },
  { rollNo: 104, name: 'Meera', age: 20, course: 'CSE' },
  { rollNo: 105, name: 'Rohit', age: 23, course: 'ME' }
];

async function main() {
  const client = new MongoClient(MONGO_URI, { serverSelectionTimeoutMS: 5000 });
  try {
    await client.connect();
    const students = client.db('studentDB').collection('students');

    // Remove samples left by an earlier run so the script can be repeated
    await students.deleteMany({ rollNo: { $in: sampleStudents.map(s => s.rollNo) } });

    // 1. Insert 5 student records
    const inserted = await students.insertMany(sampleStudents);
    console.log(`Inserted ${inserted.insertedCount} students`);

    // 2. Find all students older than 20
    const older = await students.find({ age: { $gt: 20 } }).toArray();
    console.log('Older than 20:', older.map(s => `${s.name} (${s.age})`).join(', '));

    // 3. Update a student's age using $set
    await students.updateOne({ rollNo: 101 }, { $set: { age: 20 } });
    const updated = await students.findOne({ rollNo: 101 });
    console.log(`Updated age of ${updated.name}: ${updated.age}`);

    // 4. Delete one student
    const deleted = await students.deleteOne({ rollNo: 105 });
    console.log(`Deleted ${deleted.deletedCount} student`);
    console.log(`Students left: ${await students.countDocuments()}`);
  } finally {
    await client.close();
  }
}

main().catch(err => {
  console.error('Operation failed:', err.message);
  process.exitCode = 1;
});
