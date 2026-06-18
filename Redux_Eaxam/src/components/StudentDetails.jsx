import { useDispatch } from "react-redux";
import { deleteStudent } from "../redux/studentSlice";
import { Link } from "react-router-dom";

function StudentDetails({ student }) {
  const dispatch = useDispatch();

  return (
    <div className="card p-3 mb-3">
      <h5>{student.name}</h5>
      <p>Roll No: {student.rollNo}</p>
      <p>Class: {student.class}</p>

      <div className="d-flex gap-2">
        <Link
          to={`/edit/${student.id}`}
          className="btn btn-warning"
        >
          Edit
        </Link>

        <button
          className="btn btn-danger"
          onClick={() =>
            dispatch(deleteStudent(student.id))
          }
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default StudentDetails;