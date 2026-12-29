const test = require('node:test');
const assert = require('node:assert/strict');
const Request = require('../models/Request');
const { pickFields, buildFilter } = require('../controllers/requestController');

const valid = {
  studentName: 'Diya', email: 'Diya@Example.com', category: 'Hostel', problemDescription: 'Fan is not working'
};

test('a valid request gets default priority and status', async () => {
  const request = new Request(valid);
  await request.validate();
  assert.equal(request.priority, 'Medium');
  assert.equal(request.status, 'Open');
  assert.equal(request.email, 'diya@example.com');
});

test('rejects invalid values', async () => {
  const invalid = { email: 'abc', category: 'Sports', priority: 'Now', status: 'Closed', problemDescription: ' ' };
  for (const [field, value] of Object.entries(invalid)) {
    const request = new Request({ ...valid, [field]: value });
    await assert.rejects(request.validate(), err => field in err.errors, `${field} should be rejected`);
  }
});

test('ignores fields that users must not set', () => {
  assert.deepEqual(pickFields({ status: 'Open', _id: '1', createdAt: 'x' }), { status: 'Open' });
});

test('filter matches search text literally and ignores non-text values', () => {
  const filter = buildFilter({ search: 'wi-fi?', status: 'Open', category: { $ne: 'Hostel' } });
  assert.equal(filter.status, 'Open');
  assert.equal('category' in filter, false);
  assert.ok(filter.$or[2].problemDescription.test('No WI-FI? in lab'));
  assert.ok(!filter.$or[2].problemDescription.test('wi-f'));
});
