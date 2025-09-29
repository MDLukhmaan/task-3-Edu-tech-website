import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard({ user }) {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/courses").then((res) => {
      setCourses(res.data);
    });
  }, []);

  return (
    <div className="p-6 bg-white rounded shadow-lg w-96">
      <h1 className="text-3xl font-bold text-blue-600">Hello EduTech!</h1>

      <h1 className="text-xl font-bold mb-4">Welcome, {user.name}</h1>
      <h2 className="text-lg mb-2">Courses</h2>
      <ul className="space-y-2">
        {courses.map((c) => (
          <li key={c.id} className="p-2 bg-gray-100 rounded">{c.title}</li>
        ))}
      </ul>
    </div>
  );
}
