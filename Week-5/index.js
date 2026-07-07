const mongoose = require("mongoose");

mongoose
  .connect("mongodb://127.0.0.1:27017/myDatabase")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  course: String,
});

const Student = mongoose.model("Student", studentSchema);

async function main() {
  const student = new Student({
    name: "Sushant",
    age: 19,
    course: "B.Tech CSE",
  });

  await student.save();
  console.log("Student saved!");

  const data = await Student.find();
  console.log(data);
}

main();