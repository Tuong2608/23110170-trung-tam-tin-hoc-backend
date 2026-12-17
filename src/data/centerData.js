const centerInfo = {
  name: 'Trung tâm Đào tạo Tin học TechSpark',
  address: 'Số 1 Võ Văn Ngân, Phường Linh Chiểu, TP. Thủ Đức, TP. Hồ Chí Minh',
  phone: '028 3896 8641',
  email: 'contact@techspark.edu.vn',
};

const courses = [
  {
    id: 1,
    courseName: 'Lập trình ReactJS từ cơ bản đến nâng cao',
    duration: 48,
    tuition: 4500000,
    description:
      'Khóa học trang bị kiến thức xây dựng giao diện web hiện đại với ReactJS, Hooks, React Router và kết nối REST API.',
    status: true,
  },
  {
    id: 2,
    courseName: 'Xây dựng Backend với Node.js và Express',
    duration: 54,
    tuition: 4800000,
    description:
      'Thiết kế RESTful API chuẩn, xử lý middleware, định tuyến, xác thực và triển khai ứng dụng Backend lên nền tảng Cloud.',
    status: true,
  },
  {
    id: 3,
    courseName: 'Lập trình JavaScript hiện đại (ES6+)',
    duration: 36,
    tuition: 3200000,
    description:
      'Nắm vững nền tảng JavaScript ES6+, bất đồng bộ Promise/Async-Await, thao tác DOM và xử lý dữ liệu JSON.',
    status: true,
  },
  {
    id: 4,
    courseName: 'React Native - Phát triển ứng dụng di động',
    duration: 60,
    tuition: 5500000,
    description:
      'Phát triển ứng dụng di động đa nền tảng Android và iOS sử dụng React Native, Expo và tích hợp API.',
    status: false,
  },
  {
    id: 5,
    courseName: 'Cơ sở dữ liệu SQL và Thiết kế hệ thống',
    duration: 40,
    tuition: 3800000,
    description:
      'Thiết kế lược đồ quan hệ chuẩn hóa, viết truy vấn SQL tối ưu và xây dựng kiến trúc dữ liệu cho ứng dụng thực tế.',
    status: true,
  },
  {
    id: 6,
    courseName: 'Lập trình Python cho Phân tích dữ liệu',
    duration: 50,
    tuition: 4900000,
    description:
      'Làm chủ Python, Pandas, NumPy và trực quan hóa dữ liệu phục vụ phân tích nghiệp vụ và báo cáo.',
    status: false,
  },
];

module.exports = {
  centerInfo,
  courses,
};
