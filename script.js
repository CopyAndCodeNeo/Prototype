document.addEventListener("DOMContentLoaded", () => {
  const teacherTable = document.getElementById("teacherTable");
  const recentList = document.getElementById("recent");

  // --- Teacher Dashboard ---
  if (teacherTable && typeof mockStudents !== "undefined") {
    mockStudents.forEach((s) => {
      const accuracy = ((s.correct / s.attempted) * 100).toFixed(1);
      const row = `
        <tr>
          <td>${s.name}</td>
          <td>${s.attempted}</td>
          <td>${s.correct}</td>
          <td>${accuracy}%</td>
          <td>${s.streak}</td>
        </tr>`;
      teacherTable.insertAdjacentHTML("beforeend", row);
    });
  }

  // --- Student Dashboard (mock data example) ---
  if (recentList) {
    const mockAttempts = [
      { word: "Hello", correct: true },
      { word: "World", correct: true },
      { word: "Friend", correct: false },
      { word: "School", correct: true },
    ];

    let attempted = mockAttempts.length;
    let correct = mockAttempts.filter(a => a.correct).length;
    let streak = 2;

    document.getElementById("attempted").textContent = attempted;
    document.getElementById("correct").textContent = correct;
    document.getElementById("streak").textContent = streak;

    mockAttempts.forEach(a => {
      recentList.insertAdjacentHTML(
        "beforeend",
        `<li>${a.correct ? "✅" : "❌"} ${a.word}</li>`
      );
    });
  }
});
