// src/components/Formulario.jsx
import { useState } from "react";

export default function Formulario({ campos, onSave, titulo }) {
  const [form, setForm] = useState({});

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc" }}>
      <h3>{titulo}</h3>
      {campos.map((c) => (
        <input key={c.name} name={c.name} placeholder={c.label} onChange={handleChange} style={{ display: "block", margin: "5px" }} />
      ))}
      <button onClick={() => onSave(form)}>Guardar</button>
    </div>
  );
}