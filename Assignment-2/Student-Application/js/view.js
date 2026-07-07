function displayStudents() {
  let table = document.getElementById("studentTable");

  table.innerHTML = "";

  students.forEach((student, index) => {
    table.innerHTML += `
        <tr>
            <td>${index}</td>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.gender}</td>
        </tr>
        `;
  });
}
