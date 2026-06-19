import { useEffect, useState } from "react";
import { get, patch, post, remove } from "../api/api";

export default function OrderManager() {
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ userId: "", idProduct: "", total: "" });

  useEffect(() => { cargar(); }, []);

  const cargar = async () => {
    try {
      const dataOrders = await get("/orders");
      const dataUsers = await get("/users");
      const dataProducts = await get("/products");
      
      setOrders(dataOrders);
      setUsers(dataUsers);
      setProducts(dataProducts);
    } catch (e) { 
      console.error("Error al cargar datos", e); 
    }
  };

  const crearOrden = async () => {
    try {
      if (!form.userId || !form.idProduct || !form.total) {
        return alert("Por favor complete todos los campos");
      }
      const dataToSend = {
        userId: parseInt(form.userId),
        idProduct: parseInt(form.idProduct),
        total: parseFloat(form.total)
      };
      await post("/orders", dataToSend);
      alert("Orden creada exitosamente");
      cargar();
    } catch (e) {
      alert("Error al crear: " + (e.response?.data?.message || e.message));
    }
  };

  const cambiarEstado = async (id, estadoActual) => {
    try {
      await patch(`/orders/${id}/state`, { state: !estadoActual });
      cargar();
    } catch (e) {
      alert("Error al cambiar estado: " + e.message);
    }
  };

  const eliminarOrden = async (id) => {
    if (window.confirm("¿Está seguro de eliminar esta orden?")) {
      try {
        await remove(`/orders/${id}`);
        cargar();
      } catch (e) {
        alert("Error al eliminar: " + e.message);
      }
    }
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "20px", marginBottom: "20px" }}>
      <h3>Gestión de Órdenes</h3>
      {/* Selects */}
      <select onChange={e => setForm({...form, userId: e.target.value})}>
        <option value="">Seleccione Usuario</option>
        {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
      </select>
      <select onChange={e => setForm({...form, idProduct: e.target.value})}>
        <option value="">Seleccione Producto</option>
        {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
      </select>
      <input type="number" placeholder="Total" onChange={e => setForm({...form, total: e.target.value})} />
      <button onClick={crearOrden}>Guardar Orden</button>
      
      <table border="1" width="100%" style={{ marginTop: "10px" }}>
        <thead><tr><th>ID</th><th>User</th><th>Total</th><th>Estado</th><th>Acciones</th></tr></thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.user?.name || "N/A"}</td>
              <td>{o.product.name}</td>
              <td>{o.total}</td>
              <td>{o.state ? "Activa" : "Inactiva"}</td>
              <td>
                <button onClick={() => cambiarEstado(o.id, o.state)}>Cambiar Estado</button>
                <button onClick={() => eliminarOrden(o.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}