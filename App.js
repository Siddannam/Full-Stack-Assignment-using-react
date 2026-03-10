import React, { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";

function App() {

  const [students, setStudents] = useState([
    { id: 1, name: "Rahul", email: "rahul@gmail.com", age: 21 },
    { id: 2, name: "Priya", email: "priya@gmail.com", age: 22 }
  ]);

  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(false);

  const addStudent = (student) => {
    setLoading(true);

    setTimeout(() => {
      setStudents([...students, { ...student, id: Date.now() }]);
      setLoading(false);
    }, 800);
  };

  const updateStudent = (student) => {
    setStudents(
      students.map((s) => (s.id === student.id ? student : s))
    );
    setEditingStudent(null);
  };

  const deleteStudent = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Students Management</h2>

      <StudentForm
        addStudent={addStudent}
        editingStudent={editingStudent}
        updateStudent={updateStudent}
      />

      {loading && <p>Loading...</p>}

      <StudentTable
        students={students}
        setEditingStudent={setEditingStudent}
        deleteStudent={deleteStudent}
      />
    </div>
  );
}

export default App;