
import { useContext, useEffect, useState } from "react";
import { StudentContext } from "../context/StudentContext";
import LoadingSkeleton from "../components/LoadingSkeleton";

function Dashboard() {
  const { students } = useContext(StudentContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const totalStudents = students.length;

  const activeStudents = students.filter(
    student => student.status === "Active"
  ).length;

  const inactiveStudents = students.filter(
    student => student.status === "Inactive"
  ).length;

  if (loading) {
    return <LoadingSkeleton />;
  }

  return (
    <div className="dashboard">
      <div className="page-heading">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Welcome back! Here's your student summary.</p>
        </div>
      </div>

      <div className="stats-container">
        <div className="stat-card blue">
          <span>Total Students</span>
          <h2>{totalStudents}</h2>
          <p>All registered students</p>
        </div>

        <div className="stat-card green">
          <span>Active Students</span>
          <h2>{activeStudents}</h2>
          <p>Currently active</p>
        </div>

        <div className="stat-card orange">
          <span>Inactive Students</span>
          <h2>{inactiveStudents}</h2>
          <p>Currently inactive</p>
        </div>
      </div>

      <div className="recent-section">
        <h2>Recent Students</h2>

        {students.length === 0 ? (
          <p>No students available yet.</p>
        ) : (
          students.slice(-5).reverse().map(student => (
            <div className="recent-student" key={student.id}>
              <div>
                <h3>{student.name}</h3>
                <p>{student.course}</p>
              </div>

              <span className={`status ${student.status.toLowerCase()}`}>
                {student.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;
