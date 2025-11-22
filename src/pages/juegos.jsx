import { useState } from "react";
import { Link } from "react-router-dom";
import solitario from "../assets/solitario.jpeg";
import pacman from "../assets/pacman.jpg";
import tetris from "../assets/tetris.jpg";
import agario from "../assets/agario.jpg";

export default function Juegos() {
  // Estado para reseñas
  const [reviews, setReviews] = useState([]);
  const [username, setUsername] = useState("");
  const [comment, setComment] = useState("");

  // Lista de juegos
  const games = [
    {
      id: 1,
      title: "Solitario",
      image: solitario,
      url: "https://solitarios-online.com/"
    },
    {
      id: 2,
      title: "Pacman",
      image: pacman,
      url: "https://www.pacmangratis.net/"
    },
    {
      id: 3,
      title: "Tetris",
      image: tetris,
      url: "https://tetrismania.net/"
    },
    {
      id: 4,
      title: "Agario",
      image: agario,
      url: "https://agar.io//"
    }
  ];

  // Manejar envío de reseña
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username.trim() || !comment.trim()) return;

    const newReview = {
      id: Date.now(),
      user: username,
      text: comment,
    };

    setReviews([newReview, ...reviews]);
    setUsername("");
    setComment("");
  };

  return (
    <div className="juegos-container" style={{ padding: "20px" }}>
      <h1>Backlogd de Videojuegos</h1>

      {/* LISTA DE JUEGOS */}
      <div className="games-list" style={{ display: "flex", gap: "20px" }}>
        {games.map((game) => (
          <div
            key={game.id}
            className="game-card"
            style={{
              width: "250px",
              padding: "15px",
              border: "1px solid #ccc",
              borderRadius: "10px",
              textAlign: "center",
            }}
          >
            <img
              src={game.image}
              alt={game.title}
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <h3>{game.title}</h3>

            <a
              href={game.url}
              target="_blank"
              rel="noreferrer"
              style={{ color: "green" }}
            >
             Jugar ya!!!
            </a>

            <br />
            <Link to={`/juego/${game.id}`}>
              <button style={{ marginTop: "10px" }}>Deja tu reseña</button>
            </Link>
          </div>
        ))}
      </div>

      <hr style={{ margin: "40px 0" }} />

      {/* FORMULARIO DE RESEÑAS */}
      <h2>Deja una reseña</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
        <input
          type="text"
          placeholder="Tu nombre"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
        />

        <textarea
          placeholder="Tu comentario"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
        />

        <button type="submit">Enviar Reseña</button>
      </form>

      {/* LISTADO DE RESEÑAS */}
      <h3 style={{ marginTop: "30px" }}>Reseñas de los usuarios</h3>

      {reviews.length === 0 ? (
        <p>No hay reseñas aún. ¡Sé el primero en comentar!</p>
      ) : (
        <ul style={{ padding: 0, listStyle: "none" }}>
          {reviews.map((review) => (
            <li
              key={review.id}
              style={{
                padding: "10px",
                borderBottom: "1px solid #ddd",
                marginBottom: "10px",
              }}
            >
              <strong>{review.user}:</strong>
              <p>{review.text}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
