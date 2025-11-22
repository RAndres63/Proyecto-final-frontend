import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function JuegoDetalle() {
  const { id } = useParams();
  const [juego, setJuego] = useState(null);
  const [reseñas, setReseñas] = useState([]);
  const [estrellas, setEstrellas] = useState(0);

  // Cargar juego
  useEffect(() => {
    fetch(`http://localhost:4000/api/juegos/${id}`)
      .then((res) => res.json())
      .then((data) => setJuego(data));
  }, [id]);

  // Cargar reseñas
  useEffect(() => {
    fetch(`http://localhost:4000/api/juegos/${id}/reseñas`)
      .then((res) => res.json())
      .then((data) => setReseñas(data));
  }, [id]);

  // Enviar nueva reseña
  const enviarReseña = (e) => {
  e.preventDefault();
  console.log("Botón Enviar presionado. Estrellas =", estrellas);

  if (!estrellas) return alert("Selecciona una cantidad de estrellas");

    fetch(`http://localhost:4000/api/juegos/${id}/reseñas`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ estrellas }),
    })
      .then((res) => res.json())
      .then((data) => {
        alert("¡Reseña enviada!");
        setEstrellas(0);
        setReseñas([...reseñas, data.reseña]);
      });
  };

  if (!juego) return <h2>Cargando juego...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{juego.titulo}</h1>

      <a href={juego.url} target="_blank">
        Jugar ahora
      </a>

      <hr />

      <h2>Calificar este juego</h2>

      <form onSubmit={enviarReseña}>
        <div style={{ fontSize: "30px", marginBottom: "10px" }}>
  {[1, 2, 3, 4, 5].map((n) => (
    <span
      key={n}
      onClick={() => {
        console.log("Estrella seleccionada:", n);
        setEstrellas(n);
      }}
      style={{
        color: n <= estrellas ? "gold" : "gray",
        marginRight: "8px",
        cursor: "pointer",
        userSelect: "none",
        pointerEvents: "auto",
        fontSize: "40px"
      }}
    >
      ★
    </span>
  ))}
</div>
        <button type="submit" style={{ marginTop: "10px" }}>
          Enviar Reseña
        </button>
      </form>

      <hr />

      <h2>Reseñas de Usuarios</h2>

      {reseñas.length === 0 ? (
        <p>No hay reseñas aún</p>
      ) : (
        reseñas.map((r, i) => (
          <p key={i}>
            {Array(r.estrellas).fill("★").join("")}
            {Array(5 - r.estrellas).fill("☆").join("")}
          </p>
        ))
      )}
    </div>
  );
}
