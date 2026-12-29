const test = require('node:test');
const assert = require('node:assert/strict');
const Student = require('../models/Student');
const { pickFields, buildFilter } = require('../controllers/studentController');

const valid = { rollNo: 'cse101', name: 'Aarav', email: 'Aarav@Example.com', course: 'CSE', semester: 5 };

test('accepts a valid student and normalises roll number and email', async () => {
  const student = new Student(valid);
  await student.validate();
  assert.equal(student.rollNo, 'CSE101');
  assert.equal(student.email, 'aarav@example.com');
});

test('rejects invalid values', async () => {
  const invalid = { email: 'not-an-email', course: 'ABC', semester: 9, name: '' };
  for (const [field, value] of Object.entries(invalid)) {
    const student = new Student({ ...valid, [field]: value });
    await assert.rejects(student.validate(), err => field in err.errors, `${field} should be rejected`);
  }
});

test('ignores fields that users must not set', () => {
  assert.deepEqual(pickFields({ name: 'Diya', _id: '1', createdAt: 'x' }), { name: 'Diya' });
  assert.deepEqual(pickFields(undefined), {});
});

test('search text is matched literally', () => {
  const [{ name }] = buildFilter({ search: 'a.b(' }).$or;
  assert.ok(name.test('xA.B(y'));
  assert.ok(!name.test('axb('));
});

test('filter ignores empty and non-text values', () => {
  assert.deepEqual(buildFilter({ search: '  ', course: '' }), {});
  assert.deepEqual(buildFilter({ search: { $gt: '' }, course: { $ne: 'IT' } }), {});
});
