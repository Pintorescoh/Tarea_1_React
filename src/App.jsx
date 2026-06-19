import React from "react";
import Carta from "./components/Carta";

const cartas = [
  { id: 1, nombre: "Dragón", tipo: "Fuego",  poder: 95, emoji: "🐉" },
  { id: 2, nombre: "Mago",   tipo: "Magia",  poder: 70, emoji: "🧙" },
  { id: 3, nombre: "Gato",   tipo: "Normal", poder: 30, emoji: "🐱" },
  { id: 4, nombre: "Golem",  tipo: "Tierra", poder: 88, emoji: "🗿" },
  { id: 5, nombre: "Sirena", tipo: "Agua",   poder: 60, emoji: "🧜" },
  { id: 6, nombre: "Fénix",  tipo: "Fuego",  poder: 99, emoji: "🔥" },
];

export default function App() {
  return (
    <main className="app">
      <header className="app-header">
        <h1>🃏 Mi galería de cartas</h1>
      </header>

      <section className="gallery" aria-label="Galería de cartas">
        {cartas.map((c) => (
          <Carta key={c.id} nombre={c.nombre} tipo={c.tipo} poder={c.poder} emoji={c.emoji} />
        ))}
      </section>
    </main>
  );
}
