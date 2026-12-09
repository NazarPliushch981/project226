import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { initialCourses } from "./data/coursesData";
import CourseDetailsPage from "./pages/CourseDetailsPage";

function CoursesHome() {
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "24px" }}>
      <h1>Усі курси</h1>
      <ul>
        {initialCourses.map((course) => (
          <li key={course.id} style={{ marginBottom: "10px" }}>
            <Link to={`/courses/${course.id}`}>{course.title}</Link> —{" "}
            <span>{course.level}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Navbar() {
  const { user, loginAsStudent, logout } = useAuth();

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px 24px",
        borderBottom: "1px solid #ddd",
      }}
    >
      <Link to="/" style={{ fontWeight: "bold", textDecoration: "none" }}>
        CoursePlatform
      </Link>

      <div>
        {user ? (
          <>
            <span style={{ marginRight: "12px" }}>Привіт, {user.name}</span>
            <button type="button" onClick={logout}>
              Вийти
            </button>
          </>
        ) : (
          <button type="button" onClick={loginAsStudent}>
            Увійти
          </button>
        )}
      </div>
    </header>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<CoursesHome />} />
          <Route path="/courses/:id" element={<CourseDetailsPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
