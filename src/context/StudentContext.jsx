import { createContext, useState } from "react";

export const StudentContext = createContext();

export function StudentProvider({ children }) {

  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Sanvi Mhatre",
      course: "Computer Engineering",
      year: "Third Year",
      status: "Active"
    },
    {
      id: 2,
      name: "Rahul Sharma",
      course: "Information Technology",
      year: "Second Year",
      status: "Active"
    },
    {
      id: 3,
      name: "Priya Patel",
      course: "Computer Engineering",
      year: "Third Year",
      status: "Inactive"
    }
  ]);

  return (
    <StudentContext.Provider value={{ students, setStudents }}>
      {children}
    </StudentContext.Provider>
  );
}