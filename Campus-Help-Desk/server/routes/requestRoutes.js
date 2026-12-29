const express = require('express');
const requests = require('../controllers/requestController');

const router = express.Router();

router.route('/').get(requests.getRequests).post(requests.createRequest);
router.route('/:id')
  .get(requests.getRequest)
  .put(requests.updateRequest)
  .delete(requests.deleteRequest);

module.exports = router;
