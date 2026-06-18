import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">
          Student Management
        </Link>

        <div>
          <Link
            className="btn btn-light mx-2"
            to="/"
          >
            Students
          </Link>

          <Link
            className="btn btn-light mx-2"
            to="/add"
          >
            Add Student
          </Link>

          <Link
            className="btn btn-light mx-2"
            to="/profile"
          >
            Profile
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;