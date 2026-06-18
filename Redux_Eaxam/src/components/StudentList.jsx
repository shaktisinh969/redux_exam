import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchStudents } from "../redux/studentSlice";
import StudentDetails from "./StudentDetails";

function StudentList() {
  const dispatch = useDispatch();

  const { students, loading } = useSelector(
    (state) => state.students
  );

  useEffect(() => {
    dispatch(fetchStudents());
  }, [dispatch]);

  if (loading) {
    return <h3 className="text-center mt-5">Loading...</h3>;
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Student List</h2>

      {students.length === 0 ? (
        <h4>No Students Found</h4>
      ) : (
        students.map((student) => (
          <StudentDetails
            key={student.id}
            student={student}
          />
        ))
      )}
    </div>
  );
}

export default StudentList;