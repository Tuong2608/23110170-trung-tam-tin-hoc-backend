const express = require('express');
const cors = require('cors');
const courseRoutes = require('./routes/course.routes');
const { getCenterInfo } = require('./controllers/course.controller');
const {
  notFoundHandler,
  errorHandler,
} = require('./middlewares/error.middleware');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Backend Trung tâm Đào tạo Tin học đang hoạt động.',
    endpoints: {
      health: 'GET /health',
      centerInfo: 'GET /api/center',
      listCourses: 'GET /api/courses',
      filterOpenCourses: 'GET /api/courses?status=true',
      courseDetail: 'GET /api/courses/:id',
      searchCourses: 'GET /api/courses/search?name=React',
    },
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'OK',
    message: 'Server đang hoạt động bình thường.',
    uptime: Math.round(process.uptime() * 100) / 100,
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/center', getCenterInfo);
app.use('/api/courses', courseRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
