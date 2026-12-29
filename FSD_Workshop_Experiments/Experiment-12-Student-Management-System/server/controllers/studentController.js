const Student = require('../models/Student');

const FIELDS = ['rollNo', 'name', 'email', 'course', 'semester'];
const PAGE_SIZE = 10;

// Keeps only the fields a user is allowed to set
function pickFields(body = {}) {
  return Object.fromEntries(FIELDS.filter(f => body[f] !== undefined).map(f => [f, body[f]]));
}

// Builds the MongoDB filter for ?search= and ?course=
function buildFilter({ search, course }) {
  const filter = {};
  if (typeof course === 'string' && course) filter.course = course;
  if (typeof search === 'string' && search.trim()) {
    // Escape special characters so the text is matched as typed
    const pattern = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ name: pattern }, { rollNo: pattern }, { email: pattern }];
  }
  return filter;
}

async function getStudents(req, res) {
  const filter = buildFilter(req.query);
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
  const [students, total] = await Promise.all([
    Student.find(filter).sort({ rollNo: 1 }).skip((page - 1) * PAGE_SIZE).limit(PAGE_SIZE),
    Student.countDocuments(filter)
  ]);
  res.json({ students, total, page, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)) });
}

async function getStudent(req, res) {
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json(student);
}

async function createStudent(req, res) {
  res.status(201).json(await Student.create(pickFields(req.body)));
}

async function updateStudent(req, res) {
  const student = await Student.findByIdAndUpdate(req.params.id, pickFields(req.body), {
    returnDocument: 'after',
    runValidators: true
  });
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json(student);
}

async function deleteStudent(req, res) {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json({ message: 'Student deleted successfully' });
}

module.exports = {
  pickFields, buildFilter, getStudents, getStudent, createStudent, updateStudent, deleteStudent
};
