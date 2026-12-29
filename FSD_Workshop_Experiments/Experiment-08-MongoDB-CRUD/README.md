# Experiment 8 - MongoDB CRUD Operations

```
npm install
npm start
```

MongoDB must be running. Set `MONGO_URI` to use a server other than `mongodb://127.0.0.1:27017`.

## The same steps in mongosh

```
use studentDB
db.students.insertMany([
  { rollNo: 101, name: "Aarav", age: 19, course: "CSE" },
  { rollNo: 102, name: "Diya", age: 21, course: "IT" },
  { rollNo: 103, name: "Kabir", age: 22, course: "ECE" },
  { rollNo: 104, name: "Meera", age: 20, course: "CSE" },
  { rollNo: 105, name: "Rohit", age: 23, course: "ME" }
])
db.students.find({ age: { $gt: 20 } })
db.students.updateOne({ rollNo: 101 }, { $set: { age: 20 } })
db.students.deleteOne({ rollNo: 105 })
```
