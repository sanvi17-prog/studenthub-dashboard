
import { useContext, useState } from "react";
import { StudentContext } from "../context/StudentContext";

function Students() {
  const { students, setStudents } = useContext(StudentContext);

  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [year, setYear] = useState("");
  const [status, setStatus] = useState("Active");
  const [search, setSearch] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      course: course.trim(),
      year: year.trim(),
      status
    };

    setStudents(previous => [...previous, newStudent]);

    setName("");
    setCourse("");
    setYear("");
    setStatus("Active");
  }

  function deleteStudent(id) {
    setStudents(previous =>
      previous.filter(student => student.id !== id)
    );
  }

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="students-page">
      <h1>Student Management</h1>
      <p>Add, search and manage student records.</p>

      <div className="form-section">
        <h2>Add New Student</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Student Name"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Course"
            value={course}
            onChange={e => setCourse(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Year"
            value={year}
            onChange={e => setYear(e.target.value)}
            required
          />

          <select
            value={status}
            onChange={e => setStatus(e.target.value)}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <button type="submit">Add Student</button>
        </form>
      </div>

      <div className="student-list-heading">
        <h2>Student List ({students.length})</h2>

        <input
          type="search"
          placeholder="Search students..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="students-container">
        {filteredStudents.length === 0 ? (
          <p>No matching students found.</p>
        ) : (
          filteredStudents.map(student => (
            <div className="student-card" key={student.id}>
              <div className="student-card-header">
                <h3>{student.name}</h3>

                <span className={`status ${student.status.toLowerCase()}`}>
                  {student.status}
                </span>
              </div>

              <p>Course: {student.course}</p>
              <p>Year: {student.year}</p>

              <button
                className="delete-button"
                onClick={() => deleteStudent(student.id)}
              >
                Delete Student
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Students;
