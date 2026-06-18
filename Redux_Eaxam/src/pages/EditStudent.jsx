import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateStudent } from "../redux/studentSlice";
import { useNavigate, useParams } from "react-router-dom";

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const students = useSelector(
    (state) => state.students.students
  );

  const studentData = students.find(
    (student) => String(student.id) === id
  );

  const [student, setStudent] = useState({
    id: "",
    name: "",
    rollNo: "",
    class: "",
  });

  useEffect(() => {
    if (studentData) {
      setStudent(studentData);
    }
  }, [studentData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(updateStudent(student));
    navigate("/");
  };

  return (
    <div className="container mt-4">
      <h2>Edit Student</h2>

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-3"
          value={student.name}
          onChange={(e) =>
            setStudent({
              ...student,
              name: e.target.value,
            })
          }
        />

        <input
          className="form-control mb-3"
          value={student.rollNo}
          onChange={(e) =>
            setStudent({
              ...student,
              rollNo: e.target.value,
            })
          }
        />

        <input
          className="form-control mb-3"
          value={student.class}
          onChange={(e) =>
            setStudent({
              ...student,
              class: e.target.value,
            })
          }
        />

        <button className="btn btn-success">
          Update Student
        </button>
      </form>
    </div>
  );
}

export default EditStudent;