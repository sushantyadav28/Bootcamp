function addStudent() {
  let name = document.getElementById("name").value;
  let age = document.getElementById("age").value;
  let gender = document.getElementById("gender").value;

  if (name == "" || age == "" || gender == "") {
    alert("Fill all fields");
    return;
  }

  students.push({
    name: name,
    age: age,
    gender: gender,
  });

  displayStudents();
}

function updateStudent() {
  let index = document.getElementById("updateIndex").value;

  if (index < 0 || index >= students.length) {
    alert("Invalid Index");
    return;
  }

  students[index] = {
    name: document.getElementById("updateName").value,
    age: document.getElementById("updateAge").value,
    gender: document.getElementById("updateGender").value,
  };

  displayStudents();
}

function deleteStudent() {
  let index = document.getElementById("deleteIndex").value;

  if (index < 0 || index >= students.length) {
    alert("Invalid Index");
    return;
  }

  students.splice(index, 1);

  displayStudents();
}
