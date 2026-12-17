const { centerInfo, courses } = require('../data/centerData');

const OPEN_FILTER_VALUES = new Set(['true', '1', 'open']);
const CLOSED_FILTER_VALUES = new Set(['false', '0', 'closed']);

function getCenterInfo(req, res) {
  return res.status(200).json({
    success: true,
    message: 'Lấy thông tin trung tâm thành công.',
    data: centerInfo,
  });
}

function getCourses(req, res) {
  const rawFilter =
    req.query.status !== undefined ? req.query.status : req.query.open;

  if (rawFilter === undefined) {
    return res.status(200).json({
      success: true,
      message: 'Lấy danh sách khóa học thành công.',
      total: courses.length,
      data: courses,
    });
  }

  const normalizedFilter = String(rawFilter).trim().toLowerCase();

  if (OPEN_FILTER_VALUES.has(normalizedFilter)) {
    const openCourses = courses.filter((course) => course.status === true);
    return res.status(200).json({
      success: true,
      message: 'Lấy danh sách khóa học đang mở thành công.',
      total: openCourses.length,
      data: openCourses,
    });
  }

  if (CLOSED_FILTER_VALUES.has(normalizedFilter)) {
    const closedCourses = courses.filter((course) => course.status === false);
    return res.status(200).json({
      success: true,
      message: 'Lấy danh sách khóa học đã đóng thành công.',
      total: closedCourses.length,
      data: closedCourses,
    });
  }

  return res.status(400).json({
    success: false,
    message:
      'Tham số lọc trạng thái không hợp lệ. Sử dụng status=true (đang mở) hoặc status=false (đã đóng).',
  });
}

function searchCourses(req, res) {
  const keyword =
    req.query.name !== undefined ? String(req.query.name).trim() : '';

  if (!keyword) {
    return res.status(400).json({
      success: false,
      message:
        'Vui lòng nhập từ khóa tìm kiếm theo tên khóa học (tham số name).',
    });
  }

  const normalizedKeyword = keyword.toLocaleLowerCase('vi-VN');
  const matchedCourses = courses.filter((course) =>
    course.courseName.toLocaleLowerCase('vi-VN').includes(normalizedKeyword)
  );

  if (matchedCourses.length === 0) {
    return res.status(200).json({
      success: true,
      keyword,
      total: 0,
      message: `Không tìm thấy khóa học nào phù hợp với từ khóa "${keyword}".`,
      data: [],
    });
  }

  return res.status(200).json({
    success: true,
    keyword,
    total: matchedCourses.length,
    message: 'Tìm kiếm khóa học thành công.',
    data: matchedCourses,
  });
}

function getCourseById(req, res) {
  const rawId = String(req.params.id || '').trim();

  if (!/^\d+$/.test(rawId) || Number(rawId) <= 0) {
    return res.status(400).json({
      success: false,
      message:
        'Mã khóa học không hợp lệ. Mã khóa học phải là số nguyên dương.',
    });
  }

  const courseId = Number(rawId);
  const course = courses.find((item) => item.id === courseId);

  if (!course) {
    return res.status(404).json({
      success: false,
      message: `Không tìm thấy khóa học với mã ${courseId}.`,
    });
  }

  return res.status(200).json({
    success: true,
    message: 'Lấy thông tin chi tiết khóa học thành công.',
    data: course,
  });
}

module.exports = {
  getCenterInfo,
  getCourses,
  searchCourses,
  getCourseById,
};
