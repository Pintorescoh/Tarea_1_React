import React, { useState } from "react";

function Carta({ nombre, tipo, poder, emoji }) {
  const [likes, setLikes] = useState(0);

  return (
    <article className="card" aria-label={`Carta ${nombre}`}>
      <h3 className="card-title">{emoji} {nombre}</h3>
      <p className="card-meta">Tipo: <span className="strong">{tipo}</span></p>
      <p className="card-meta">Poder: <span className="strong">{poder}</span></p>

      {poder > 80 && <div className="legend">⚡ <strong>LEGENDARIA</strong></div>}

      <div className="card-actions">
        <button type="button" className="btn" onClick={() => alert(`Elegiste: ${nombre}`)}>
          Ver carta
        </button>

        <button type="button" className="btn like" onClick={() => setLikes((l) => l + 1)}>
          ❤️ {likes}
        </button>
      </div>
    </article>
  );
}

export default Carta;
