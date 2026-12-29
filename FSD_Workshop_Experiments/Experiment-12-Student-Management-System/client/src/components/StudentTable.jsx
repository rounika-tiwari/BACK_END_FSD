function StudentTable({ students, onEdit, onDelete }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Roll no.</th><th>Name</th><th>Email</th><th>Course</th><th>Semester</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student._id}>
              <td>{student.rollNo}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>
              <td>{student.semester}</td>
              <td className="row-actions">
                <button className="secondary" onClick={() => onEdit(student)}>Edit</button>
                <button className="danger" onClick={() => onDelete(student)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
