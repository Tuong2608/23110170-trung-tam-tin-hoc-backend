const express = require('express');
const {
  getCourses,
  searchCourses,
  getCourseById,
} = require('../controllers/course.controller');

const router = express.Router();

// Đăng ký /search trước /:id để Express không hiểu nhầm 'search' là mã khóa học
router.get('/', getCourses);
router.get('/search', searchCourses);
router.get('/:id', getCourseById);

module.exports = router;
