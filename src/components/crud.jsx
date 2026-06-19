// src/components/Tabla.jsx
export default function Tabla({ datos, columnas, onEliminar, onPatch }) {
  return (
    <table border="1" style={{ width: "100%" }}>
      <thead>
        <tr>{columnas.map(c => <th key={c}>{c}</th>)}<th>Acciones</th></tr>
      </thead>
      <tbody>
        {datos.map((item) => (
          <tr key={item.id}>
            {columnas.map(c => <td key={c}>{String(item[c])}</td>)}
            <td>
              <button onClick={() => onEliminar(item.id)}>Eliminar</button>
              {item.state !== undefined && (
                <button onClick={() => onPatch(item.id, item.state)}>
                  Cambiar Estado ({item.state ? "Activo" : "Inactivo"})
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}