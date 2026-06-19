import { useEffect, useState } from "react";
// Importamos las funciones de su archivo api.js
import { get, post, remove } from "../api/api";

export default function ProductManager() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", price: "" });

  useEffect(() => { cargar(); }, []);

  const cargar = async () => {
    try {
      // Usamos su función 'get' centralizada
      const data = await get("/products");
      setProducts(data);
    } catch (e) {
      console.error("Error al cargar productos", e);
    }
  };

  const guardar = async () => {
    try {
      // Usamos su función 'post' centralizada
      await post("/products", { 
        ...form, 
        price: parseFloat(form.price) 
      });
      alert("Producto creado");
      cargar(); // Recargamos la lista
    } catch (e) {
      alert("Error al guardar producto");
    }
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "20px", marginBottom: "20px" }}>
      <h3>Gestión de Productos</h3>
      <input placeholder="Nombre" onChange={e => setForm({...form, name: e.target.value})} />
      <input placeholder="Descripción" onChange={e => setForm({...form, description: e.target.value})} />
      <input type="number" placeholder="Precio" onChange={e => setForm({...form, price: e.target.value})} />
      <button onClick={guardar}>Crear Producto</button>
      
      <table border="1" style={{ marginTop: "10px", width: "100%" }}>
        <thead><tr><th>Nombre</th><th>Precio</th><th>Acciones</th></tr></thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>${p.price}</td>
              <td>
                <button onClick={() => remove(`/products/${p.id}`).then(cargar)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}