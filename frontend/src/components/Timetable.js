import React from "react";

const timetableData = [
  { day: "Monday", subjects: ["Math", "Physics", "English"] },
  { day: "Tuesday", subjects: ["Biology", "Chemistry", "History"] },
  { day: "Wednesday", subjects: ["Math", "Geography", "Art"] },
  { day: "Thursday", subjects: ["English", "Physics", "Computer Science"] },
  { day: "Friday", subjects: ["Chemistry", "Math", "PE"] },
];

const Timetable = () => {
  return (
    <div className="timetable-container">
      <h2>Weekly Timetable</h2>
      <table className="timetable">
        <thead>
          <tr>
            <th>Day</th>
            <th>Subjects</th>
          </tr>
        </thead>
        <tbody>
          {timetableData.map((dayItem, index) => (
            <tr key={index}>
              <td>{dayItem.day}</td>
              <td>{dayItem.subjects.join(", ")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Timetable;
