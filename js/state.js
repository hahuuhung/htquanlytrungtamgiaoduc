// Initial Mock Data
const INITIAL_DATA = {
  branches: [
    { id: 1, name: "Cơ sở 1 - Quận 1" },
    { id: 2, name: "Cơ sở 2 - Quận 3" },
    { id: 3, name: "Cơ sở 3 - Quận 7" }
  ],
  currentBranchId: 1,
  users: [
    { id: 1, username: "admin", role: "admin", name: "Nguyễn Minh Anh" },
    { id: 2, username: "teacher.viet", role: "teacher", name: "Trần Quốc Việt" },
    { id: 3, username: "teacher.lan", role: "teacher", name: "Lê Thị Lan" },
    { id: 4, username: "student.an", role: "student", name: "Lê Hoài An" },
    { id: 5, username: "student.binh", role: "student", name: "Nguyễn Thanh Bình" }
  ],
  students: [
    { id: 1, name: "Lê Hoài An", dob: "2015-05-12", phone: "0901234567", email: "an.le@gmail.com", parentName: "Lê Hữu Tùng", skills: { listening: 85, speaking: 78, reading: 90, writing: 82 } },
    { id: 2, name: "Nguyễn Thanh Bình", dob: "2016-08-22", phone: "0912345678", email: "binh.nguyen@gmail.com", parentName: "Nguyễn Văn Hùng", skills: { listening: 72, speaking: 65, reading: 80, writing: 70 } },
    { id: 3, name: "Phạm Minh Chi", dob: "2015-11-30", phone: "0923456789", email: "chi.pham@gmail.com", parentName: "Phạm Minh Tuấn", skills: { listening: 90, speaking: 92, reading: 88, writing: 95 } },
    { id: 4, name: "Hoàng Tiến Dũng", dob: "2014-03-15", phone: "0934567890", email: "dung.hoang@gmail.com", parentName: "Hoàng Tiến Đạt", skills: { listening: 65, speaking: 60, reading: 70, writing: 62 } },
    { id: 5, name: "Vũ Mai Phương", dob: "2015-01-25", phone: "0945678901", email: "phuong.vu@gmail.com", parentName: "Vũ Văn Nam", skills: { listening: 80, speaking: 85, reading: 85, writing: 80 } }
  ],
  teachers: [
    { id: 1, name: "Trần Quốc Việt", phone: "0988776655", email: "viet.tran@center.edu.vn", specialization: "IELTS / Giao tiếp", salaryConfig: { base: 5000000, perSession: 350000 } },
    { id: 2, name: "Lê Thị Lan", phone: "0977665544", email: "lan.le@center.edu.vn", specialization: "Tiếng Anh Trẻ Em (YLE)", salaryConfig: { base: 4500000, perSession: 250000 } }
  ],
  rooms: [
    { id: 1, name: "Phòng A01 - Premium" },
    { id: 2, name: "Phòng A02 - Standard" },
    { id: 3, name: "Phòng Lab B01" }
  ],
  classes: [
    { id: 1, name: "English Super Kids (ESK-01)", fee: 3200000, totalSessions: 24, status: "active", teacherId: 2, tutorId: 1, roomId: 2 },
    { id: 2, name: "IELTS Target 6.5 (IELTS-02)", fee: 6500000, totalSessions: 36, status: "active", teacherId: 1, tutorId: null, roomId: 1 },
    { id: 3, name: "Phát âm chuẩn Mỹ (PRON-03)", fee: 2800000, totalSessions: 16, status: "pending", teacherId: 1, tutorId: 2, roomId: 3 }
  ],
  classStudents: [
    { classId: 1, studentId: 1, enrollDate: "2026-05-01", status: "studying" },
    { classId: 1, studentId: 2, enrollDate: "2026-05-02", status: "studying" },
    { classId: 1, studentId: 4, enrollDate: "2026-05-05", status: "studying" },
    { classId: 2, studentId: 3, enrollDate: "2026-04-10", status: "studying" },
    { classId: 2, studentId: 5, enrollDate: "2026-04-12", status: "studying" }
  ],
  schedules: [
    { id: 1, classId: 1, dayOfWeek: 2, shift: "Ca 1 (17:30 - 19:00)", roomId: 2 },
    { id: 2, classId: 1, dayOfWeek: 4, shift: "Ca 1 (17:30 - 19:00)", roomId: 2 },
    { id: 3, classId: 2, dayOfWeek: 3, shift: "Ca 2 (19:15 - 20:45)", roomId: 1 },
    { id: 4, classId: 2, dayOfWeek: 5, shift: "Ca 2 (19:15 - 20:45)", roomId: 1 }
  ],
  attendance: [
    { classId: 1, studentId: 1, date: "2026-06-10", status: "present", note: "" },
    { classId: 1, studentId: 2, date: "2026-06-10", status: "present", note: "" },
    { classId: 1, studentId: 4, date: "2026-06-10", status: "absent", note: "Bị ốm có phép" },
    { classId: 1, studentId: 1, date: "2026-06-12", status: "present", note: "" },
    { classId: 1, studentId: 2, date: "2026-06-12", status: "present", note: "Đi muộn 10 phút" },
    { classId: 1, studentId: 4, date: "2026-06-12", status: "present", note: "" }
  ],
  tuitionPayments: [
    { id: 1, studentId: 1, classId: 1, amount: 3200000, date: "2026-05-01", method: "transfer" },
    { id: 2, studentId: 2, classId: 1, amount: 2000000, date: "2026-05-02", method: "cash" }, // unpaid remaining 1,200,000
    { id: 3, studentId: 3, classId: 2, amount: 6500000, date: "2026-04-10", method: "transfer" }
  ],
  operatingExpenses: [
    { id: 1, description: "Tiền thuê mặt bằng cơ sở 1", amount: 12000000, date: "2026-06-01", category: "Mặt bằng" },
    { id: 2, description: "Tiền điện tháng 5", amount: 2800000, date: "2026-06-05", category: "Điện nước" },
    { id: 3, description: "Chạy quảng cáo Facebook tuyển sinh hè", amount: 5000000, date: "2026-06-08", category: "Marketing" }
  ],
  quizLeaderboard: [
    { studentName: "Phạm Minh Chi", quizzesSolved: 12, accuracy: 95, timeUsed: "04:30" },
    { studentName: "Lê Hoài An", quizzesSolved: 11, accuracy: 90, timeUsed: "05:10" },
    { studentName: "Vũ Mai Phương", quizzesSolved: 9, accuracy: 85, timeUsed: "06:00" },
    { studentName: "Nguyễn Thanh Bình", quizzesSolved: 8, accuracy: 80, timeUsed: "06:45" }
  ]
};

// Database class to handle localStorage caching
class DB {
  constructor() {
    this.key = "educational_center_db";
    this.data = this.load();
  }

  load() {
    const raw = localStorage.getItem(this.key);
    if (!raw) {
      localStorage.setItem(this.key, JSON.stringify(INITIAL_DATA));
      return INITIAL_DATA;
    }
    return JSON.parse(raw);
  }

  save() {
    localStorage.setItem(this.key, JSON.stringify(this.data));
  }

  get(table) {
    return this.data[table];
  }

  set(table, records) {
    this.data[table] = records;
    this.save();
  }

  addRecord(table, record) {
    const records = this.get(table);
    records.push(record);
    this.set(table, records);
  }
}

export const db = new DB();
export default db;
