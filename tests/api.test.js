const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/app');

let server;
let baseUrl;

async function requestJson(reqPath) {
  const response = await fetch(`${baseUrl}${reqPath}`);
  const text = await response.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    json = null;
  }
  return {
    status: response.status,
    headers: response.headers,
    json,
    text,
  };
}

describe('IT Training Center Backend API', () => {
  before(async () => {
    await new Promise((resolve) => {
      server = app.listen(0, '127.0.0.1', () => {
        baseUrl = `http://127.0.0.1:${server.address().port}`;
        resolve();
      });
    });
  });

  after(async () => {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
  });

  it('GET /health - trả về trạng thái server đang hoạt động', async () => {
    const res = await requestJson('/health');
    assert.equal(res.status, 200);
    assert.equal(res.json.success, true);
    assert.equal(res.json.status, 'OK');
    assert.ok(res.json.message);
  });

  it('GET /api/center - trả về đầy đủ 4 thông tin trung tâm', async () => {
    const res = await requestJson('/api/center');
    assert.equal(res.status, 200);
    assert.equal(res.json.success, true);
    assert.equal(typeof res.json.data.name, 'string');
    assert.equal(typeof res.json.data.address, 'string');
    assert.equal(typeof res.json.data.phone, 'string');
    assert.equal(typeof res.json.data.email, 'string');
    assert.ok(res.json.data.name.length > 0);
    assert.ok(res.json.data.address.length > 0);
    assert.ok(res.json.data.phone.length > 0);
    assert.ok(res.json.data.email.includes('@'));
  });

  it('GET /api/courses - trả về toàn bộ 6 khóa học đúng kiểu dữ liệu', async () => {
    const res = await requestJson('/api/courses');
    assert.equal(res.status, 200);
    assert.equal(res.json.success, true);
    assert.equal(res.json.total, 6);
    assert.equal(res.json.data.length, 6);

    for (const course of res.json.data) {
      assert.equal(typeof course.id, 'number');
      assert.equal(typeof course.courseName, 'string');
      assert.equal(typeof course.duration, 'number');
      assert.equal(typeof course.tuition, 'number');
      assert.equal(typeof course.description, 'string');
      assert.equal(typeof course.status, 'boolean');
    }
  });

  it('GET /api/courses?status=true - chỉ trả về 4 khóa học đang mở', async () => {
    const res = await requestJson('/api/courses?status=true');
    assert.equal(res.status, 200);
    assert.equal(res.json.success, true);
    assert.equal(res.json.total, 4);
    assert.ok(res.json.data.every((c) => c.status === true));
  });

  it('GET /api/courses?open=true - hỗ trợ lọc khóa học đang mở qua tham số open=true', async () => {
    const res = await requestJson('/api/courses?open=true');
    assert.equal(res.status, 200);
    assert.equal(res.json.success, true);
    assert.equal(res.json.total, 4);
    assert.ok(res.json.data.every((c) => c.status === true));
  });

  it('GET /api/courses?status=false - chỉ trả về 2 khóa học đã đóng', async () => {
    const res = await requestJson('/api/courses?status=false');
    assert.equal(res.status, 200);
    assert.equal(res.json.success, true);
    assert.equal(res.json.total, 2);
    assert.ok(res.json.data.every((c) => c.status === false));
  });

  it('GET /api/courses?status=abc - trả về 400 khi tham số lọc không hợp lệ', async () => {
    const res = await requestJson('/api/courses?status=abc');
    assert.equal(res.status, 400);
    assert.equal(res.json.success, false);
    assert.ok(res.json.message);
  });

  it('GET /api/courses/1 - trả về chi tiết khóa học có id = 1', async () => {
    const res = await requestJson('/api/courses/1');
    assert.equal(res.status, 200);
    assert.equal(res.json.success, true);
    assert.equal(res.json.data.id, 1);
    assert.ok(res.json.data.courseName.includes('ReactJS'));
  });

  it('GET /api/courses/999 - trả về 404 khi không tìm thấy khóa học', async () => {
    const res = await requestJson('/api/courses/999');
    assert.equal(res.status, 404);
    assert.equal(res.json.success, false);
    assert.ok(res.json.message.includes('Không tìm thấy'));
  });

  it('GET /api/courses/abc - trả về 400 khi mã khóa học không hợp lệ', async () => {
    const res = await requestJson('/api/courses/abc');
    assert.equal(res.status, 400);
    assert.equal(res.json.success, false);
    assert.ok(res.json.message);
  });

  it('GET /api/courses/search?name=React - trả về 2 khóa học chứa React', async () => {
    const res = await requestJson('/api/courses/search?name=React');
    assert.equal(res.status, 200);
    assert.equal(res.json.success, true);
    assert.equal(res.json.total, 2);
    assert.ok(res.json.data.every((c) => c.courseName.toLowerCase().includes('react')));
  });

  it('GET /api/courses/search?name=react & ?name=REACT - không phân biệt hoa thường', async () => {
    const lowerRes = await requestJson('/api/courses/search?name=react');
    const upperRes = await requestJson('/api/courses/search?name=REACT');

    assert.equal(lowerRes.status, 200);
    assert.equal(upperRes.status, 200);
    assert.equal(lowerRes.json.total, 2);
    assert.equal(upperRes.json.total, 2);
    assert.deepEqual(
      lowerRes.json.data.map((c) => c.id),
      upperRes.json.data.map((c) => c.id)
    );
  });

  it('GET /api/courses/search?name=Ruby - trả về mảng rỗng khi không có khóa phù hợp', async () => {
    const res = await requestJson('/api/courses/search?name=Ruby');
    assert.equal(res.status, 200);
    assert.equal(res.json.success, true);
    assert.equal(res.json.total, 0);
    assert.deepEqual(res.json.data, []);
    assert.ok(res.json.message.includes('Không tìm thấy'));
  });

  it('GET /api/courses/search - trả về 400 khi thiếu tham số name', async () => {
    const res = await requestJson('/api/courses/search');
    assert.equal(res.status, 400);
    assert.equal(res.json.success, false);
    assert.ok(res.json.message);
  });

  it('GET /khong-ton-tai - trả về 404 JSON cho endpoint không tồn tại', async () => {
    const res = await requestJson('/khong-ton-tai');
    assert.equal(res.status, 404);
    assert.equal(res.json.success, false);
    assert.ok(res.json.message);
  });

  it('CORS header được bật cho các request từ bên ngoài', async () => {
    const res = await requestJson('/health');
    assert.equal(res.headers.get('access-control-allow-origin'), '*');
  });
});
