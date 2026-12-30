
import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function Settings() {
  const { students } = useContext(StudentContext);

  return (
    <div className="settings-page">
      <h1>Settings</h1>
      <p>Dashboard information and preferences.</p>

      <div className="settings-card">
        <h3>Application Information</h3>
        <p>Application: StudentHub</p>
        <p>Version: 1.0.0</p>
        <p>Platform: React Dashboard</p>
      </div>

      <div className="settings-card">
        <h3>Student Statistics</h3>
        <p>Total registered students: {students.length}</p>
      </div>

      <div className="settings-card">
        <h3>About StudentHub</h3>
        <p>
          StudentHub is a student management dashboard
          built using React, React Router and Context API.
        </p>
      </div>
    </div>
  );
}

export default Settings;
