import { useState } from "react";
import { useDispatch } from "react-redux";
import { addStudent } from "../redux/studentSlice";

function StudentForm() {
  const dispatch = useDispatch();

  const [student, setStudent] = useState({
    name: "",
    rollNo: "",
    class: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(addStudent(student));

    setStudent({
      name: "",
      rollNo: "",
      class: ""
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        value={student.name}
        onChange={(e) =>
          setStudent({
            ...student,
            name: e.target.value
          })
        }
      />

      <input
        placeholder="Roll No"
        value={student.rollNo}
        onChange={(e) =>
          setStudent({
            ...student,
            rollNo: e.target.value
          })
        }
      />

      <input
        placeholder="Class"
        value={student.class}
        onChange={(e) =>
          setStudent({
            ...student,
            class: e.target.value
          })
        }
      />

      <button>Add Student</button>
    </form>
  );
}

export default StudentForm;