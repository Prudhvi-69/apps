const BASE_URL = "https://8080-eeffcfcabfdb331531831bccfaccecfone.premiumproject.examly.io/api/courses";

export async function fetchCourses() {
  const res = await fetch(BASE_URL);
  return res.json();
}

export async function addCourse(course) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(course),
  });
  return res.json();
}

export async function enrollInCourse(courseId, student) {
  const res = await fetch(`${BASE_URL}/${courseId}/enroll?student=${student}`, {
    method: "PUT",
  });
  return res.json();
}

export async function updateProgress(courseId, student, progress) {
  const res = await fetch(`${BASE_URL}/${courseId}/progress?student=${student}&progress=${progress}`, {
    method: "PUT",
  });
  return res.json();
}

export async function getQuiz(courseId) {
  const res = await fetch(`${BASE_URL}/${courseId}/quiz`);
  return res.json();
}

export async function submitQuiz(courseId, student, score) {
  const res = await fetch(`${BASE_URL}/${courseId}/quiz?student=${student}&score=${score}`, {
    method: "POST",
  });
  return res.text();
}
