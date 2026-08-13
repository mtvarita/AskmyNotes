function StudentCard({ students }) {
  return (
    <div className="student-card">
      {students.map((student) => (
        <div
          key={student.name}
          style={{  
            border: "3px solid blue",
            margin: "10px",
            padding: "20px",
          }}
        >
          <h2>{student.name}</h2>
          <p>Course: {student.course}</p>
          <p>Year: {student.year}</p>
          <p>Skill: {student.skill}</p>
        </div>
      ))}
    </div>
  );
}

export default StudentCard;