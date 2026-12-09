import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function CourseReviews({ reviews, onAddReview }) {
  const { user, loginAsStudent } = useAuth();
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user) {
      setError("Залишити відгук може лише авторизований користувач.");
      return;
    }

    if (!comment.trim()) {
      setError("Напиши текст відгуку перед відправкою.");
      return;
    }

    onAddReview({
      id: Date.now().toString(),
      author: user.name,
      rating: Number(rating),
      comment: comment.trim(),
    });

    setComment("");
    setRating(5);
    setError("");
  };

  return (
    <section style={{ marginTop: "32px" }}>
      <h2>Відгуки ({reviews.length})</h2>

      {reviews.length === 0 ? (
        <p>Відгуків поки немає. Будь першим!</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {reviews.map((rev) => (
            <li
              key={rev.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "12px",
                marginBottom: "10px",
              }}
            >
              <strong>{rev.author}</strong> — Оцінка: {rev.rating}/5
              <p style={{ margin: "6px 0 0" }}>{rev.comment}</p>
            </li>
          ))}
        </ul>
      )}

      <div style={{ marginTop: "20px" }}>
        {user ? (
          <form onSubmit={handleSubmit}>
            <h3>Залишити відгук як {user.name}</h3>

            <div style={{ marginBottom: "10px" }}>
              <label>
                Оцінка:{" "}
                <select
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                >
                  <option value={5}>5 — Супер</option>
                  <option value={4}>4 — Добре</option>
                  <option value={3}>3 — Нормально</option>
                  <option value={2}>2 — Слабко</option>
                  <option value={1}>1 — Погано</option>
                </select>
              </label>
            </div>

            <div style={{ marginBottom: "10px" }}>
              <textarea
                rows={4}
                cols={45}
                placeholder="Напиши відгук "
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
            </div>

            {error && <p style={{ color: "crimson" }}>{error}</p>}

            <button type="submit">Додати відгук</button>
          </form>
        ) : (
          <div
            style={{
              padding: "14px",
              background: "#f6f6f6",
              borderRadius: "8px",
            }}
          >
            <p style={{ marginTop: 0 }}>
              Додавати відгуки можуть лише авторизовані користувачі.
            </p>
            <button type="button" onClick={loginAsStudent}>
              Увійти щоб залишити відгук
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
