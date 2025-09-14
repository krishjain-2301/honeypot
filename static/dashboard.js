document.getElementById("mode-toggle").addEventListener("change", function () {
  document.querySelector(".panel").classList.toggle("dark");
  document.body.classList.toggle("dark-body");
});

document.getElementById("search-button").addEventListener("click", async () => {
  const id = document.getElementById("student-id").value;
  const resultDiv = document.getElementById("result");
  try {
    const res = await fetch(`/get_student/${id}`);
    const data = await res.json();
    if (data.error) {
      resultDiv.textContent = "Student not found.";
    } else {
      resultDiv.textContent = "Student data loaded. Click a field.";
      window.currentStudent = data;
    }
  } catch (err) {
    resultDiv.textContent = "Error fetching data.";
  }
});

document.querySelectorAll(".info-btn").forEach(button => {
  button.addEventListener("click", () => {
    const type = button.dataset.type;
    const student = window.currentStudent;
    if (!student) {
      document.getElementById("result").textContent = "No student loaded.";
      return;
    }

    let value = "";
    switch (type) {
      case "name": value = student.name; break;
      case "dob": value = student.dob; break;
      case "email": value = student.email; break;
      case "phone": value = student.phone; break;
      case "city": value = student.city; break;
      case "fee": value = student.fee_category; break;
      default: value = "Unknown";
    }
    document.getElementById("result").textContent = `${type.toUpperCase()}: ${value}`;

    // log event
    fetch("/log", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ action: type, target: student.id })
    });
  });
});
