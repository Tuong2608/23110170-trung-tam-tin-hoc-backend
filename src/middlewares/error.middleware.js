function notFoundHandler(req, res) {
  return res.status(404).json({
    success: false,
    message: `Không tìm thấy đường dẫn: ${req.method} ${req.originalUrl}`,
  });
}

function errorHandler(err, req, res, next) {
  console.error('Lỗi không mong muốn:', err);
  return res.status(500).json({
    success: false,
    message: 'Lỗi máy chủ nội bộ.',
  });
}

module.exports = {
  notFoundHandler,
  errorHandler,
};
