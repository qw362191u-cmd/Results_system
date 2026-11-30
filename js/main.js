// ===== الخطوة 2: كلاس Student مع الكبسلة (Private Fields + set) =====
class Student {
  #name;
  #grades = [0, 0, 0];
  #attendance = 0;

  constructor(name, grade1, grade2, grade3, attendance) {
    this.name = name;
    this.grade1 = grade1;
    this.grade2 = grade2;
    this.grade3 = grade3;
    this.attendance = attendance;
  }

  // دالة مساعدة للتحقق من أي رقم (حارس الأمان)
  static #validate(value, label) {
    if (value === "" || value === null || value === undefined || Number.isNaN(Number(value))) {
      throw new Error(`حقل ${label} فارغ أو غير صالح`);
    }
    const num = Number(value);
    if (num < 0 || num > 100) {
      throw new Error(`${label} يجب أن تكون بين 0 و 100`);
    }
    return num;
  }

  get name() { return this.#name; }
  set name(value) {
    if (typeof value !== "string" || value.trim() === "") {
      throw new Error("اسم الطالب مطلوب ولا يمكن تركه فارغاً");
    }
    this.#name = value.trim();
  }

  get grade1() { return this.#grades[0]; }
  set grade1(v) { this.#grades[0] = Student.#validate(v, "درجة المادة الأولى"); }

  get grade2() { return this.#grades[1]; }
  set grade2(v) { this.#grades[1] = Student.#validate(v, "درجة المادة الثانية"); }

  get grade3() { return this.#grades[2]; }
  set grade3(v) { this.#grades[2] = Student.#validate(v, "درجة المادة الثالثة"); }

  get attendance() { return this.#attendance; }
  set attendance(v) { this.#attendance = Student.#validate(v, "نسبة الحضور"); }

  get average() {
    return this.#grades.reduce((sum, g) => sum + g, 0) / this.#grades.length;
  }
}

// ===== الخطوة 3: التفاعل مع الشاشة =====
const studentsList = [];

const nameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");
const addBtn = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");
const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");

function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function renderStudents() {
  studentsBox.innerHTML = `<ul>${studentsList
    .map((s) => `<li>${escapeHTML(s.name)} <span class="text-muted">(المتوسط: ${s.average.toFixed(2)})</span></li>`)
    .join("")}</ul>`;
}

addBtn.onclick = function () {
  try {
    const student = new Student(
      nameInput.value,
      grade1Input.value,
      grade2Input.value,
      grade3Input.value,
      attendanceInput.value
    );
    studentsList.push(student);
    renderStudents();
    errorBox.textContent = "";
    [nameInput, grade1Input, grade2Input, grade3Input, attendanceInput].forEach((i) => (i.value = ""));
    nameInput.focus();
  } catch (error) {
    errorBox.textContent = error.message;
  }
};

// ===== الخطوة 4: لجنة الرأفة =====
mercyBtn.onclick = function () {
  // Filter: المتوسط بين 40 و 49
  const struggling = studentsList.filter((s) => s.average >= 40 && s.average <= 49);

  // Map: إضافة 5 درجات رأفة
  const updated = struggling.map((s) => ({ name: s.name, newAverage: s.average + 5 }));

  // Reduce: جمع المتوسطات الجديدة ثم القسمة (مع منع القسمة على صفر)
  let overall = 0;
  if (updated.length > 0) {
    const total = updated.reduce((sum, s) => sum + s.newAverage, 0);
    overall = total / updated.length;
  }

  if (updated.length === 0) {
    reportBox.innerHTML = `<p class="mb-0">لا يوجد طلاب متعثرون (متوسطهم بين 40 و 49).</p>`;
    return;
  }

  reportBox.innerHTML = `
    <p class="report-line"><strong>عدد الطلاب المتعثرين:</strong> ${updated.length}</p>
    <p class="report-line"><strong>الأسماء:</strong></p>
    <ul>${updated.map((s) => `<li>${escapeHTML(s.name)} - المتوسط بعد الرأفة: ${s.newAverage.toFixed(2)}</li>`).join("")}</ul>
    <p class="report-line"><strong>المتوسط العام بعد الرأفة:</strong> ${overall.toFixed(2)}</p>
  `;
};
