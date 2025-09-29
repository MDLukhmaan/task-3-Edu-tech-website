import React from "react";

const courseList = [
  { id: 1, title: "React for Beginners", description: "Learn React from scratch." },
  { id: 2, title: "Advanced JavaScript", description: "Deep dive into JS." },
  { id: 3, title: "Python Data Science", description: "Data Science with Python." }
];

function Courses() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {courseList.map(course => (
        <div key={course.id} className="bg-white p-4 rounded shadow">
          <h3 className="font-bold text-lg">{course.title}</h3>
          <p>{course.description}</p>
        </div>
      ))}
    </div>
  );
}

export default Courses;
