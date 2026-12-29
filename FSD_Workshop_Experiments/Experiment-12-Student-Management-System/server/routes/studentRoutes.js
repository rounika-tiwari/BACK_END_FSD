const express = require('express');
const students = require('../controllers/studentController');

const router = express.Router();

router.route('/').get(students.getStudents).post(students.createStudent);
router.route('/:id')
  .get(students.getStudent)
  .put(students.updateStudent)
  .delete(students.deleteStudent);

module.exports = router;
