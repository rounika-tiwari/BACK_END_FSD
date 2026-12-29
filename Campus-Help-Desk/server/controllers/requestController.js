const Request = require('../models/Request');

const FIELDS = ['studentName', 'email', 'category', 'problemDescription', 'priority', 'status'];

// Keeps only the fields a user is allowed to set
function pickFields(body = {}) {
  return Object.fromEntries(FIELDS.filter(f => body[f] !== undefined).map(f => [f, body[f]]));
}

// Builds the MongoDB filter from the query string
function buildFilter({ search, category, status }) {
  const filter = {};
  if (typeof category === 'string' && category) filter.category = category;
  if (typeof status === 'string' && status) filter.status = status;
  if (typeof search === 'string' && search.trim()) {
    // Escape special characters so the text is matched as typed
    const pattern = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ studentName: pattern }, { email: pattern }, { problemDescription: pattern }];
  }
  return filter;
}

async function getRequests(req, res) {
  // Counts follow the search and category, so the status tabs match the list
  const { status, ...rest } = req.query;
  const base = buildFilter(rest);
  const [requests, ...totals] = await Promise.all([
    Request.find(buildFilter(req.query)).sort({ createdAt: -1 }),
    ...Request.STATUSES.map(s => Request.countDocuments({ ...base, status: s }))
  ]);
  const counts = Object.fromEntries(Request.STATUSES.map((s, i) => [s, totals[i]]));
  res.json({ requests, counts });
}

async function getRequest(req, res) {
  const request = await Request.findById(req.params.id);
  if (!request) return res.status(404).json({ message: 'Request not found' });
  res.json(request);
}

async function createRequest(req, res) {
  // A new request always starts as Open
  const { status, ...fields } = pickFields(req.body);
  res.status(201).json(await Request.create(fields));
}

async function updateRequest(req, res) {
  const request = await Request.findByIdAndUpdate(req.params.id, pickFields(req.body), {
    returnDocument: 'after',
    runValidators: true
  });
  if (!request) return res.status(404).json({ message: 'Request not found' });
  res.json(request);
}

async function deleteRequest(req, res) {
  const request = await Request.findByIdAndDelete(req.params.id);
  if (!request) return res.status(404).json({ message: 'Request not found' });
  res.json({ message: 'Request deleted successfully' });
}

module.exports = {
  pickFields, buildFilter, getRequests, getRequest, createRequest, updateRequest, deleteRequest
};
