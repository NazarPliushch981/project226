import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { initialCourses } from "../data/coursesData";
import CourseReviews from "../components/CourseReviews";

export default function CourseDetailsPage() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    const found = initialCourses.find((item) => item.id === id) || null;
    setCourse(found);
  }, [id]);

  const handleAddReview = (newReview) => {
    setCourse((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        reviews: [newReview, ...prev.reviews],
      };
    });
  };

  if (!course) {
    return (
      <div style={{ padding: "24px" }}>
        <h2>Курс не знайдено</h2>
        <Link to="/">Повернутися до  курсів</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "24px" }}>
      <Link to="/">← Назад до курсів</Link>

      <h1 style={{ marginTop: "12px" }}>{course.title}</h1>
      <p>{course.description}</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: "12px",
          background: "#fafafa",
          border: "1px solid #e5e5e5",
          borderRadius: "8px",
          padding: "16px",
          margin: "20px 0",
        }}
      >
        <div>
          <strong>Викладач:</strong> {course.instructor}
        </div>
        <div>
          <strong>Тривалість:</strong> {course.duration}
        </div>
        <div>
          <strong>Рівень:</strong> {course.level}
        </div>
        <div>
          <strong>Вартість:</strong> {course.price}
        </div>
      </div>

      <h3>Програма курсу</h3>
      <ul>
        {course.syllabus.map((topic, index) => (
          <li key={index}>{topic}</li>
        ))}
      </ul>

      <CourseReviews
        reviews={course.reviews}
        onAddReview={handleAddReview}
      />
    </div>
  );
}
