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
    <div style={styles.card}>
      <h3 style={styles.title}>Gestión de Órdenes</h3>
      
      <div style={styles.formGroup}>
        <select style={styles.input} onChange={e => setForm({...form, userId: e.target.value})}>
          <option value="">Seleccione Usuario</option>
          {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
        </select>
        
        <select style={styles.input} onChange={e => setForm({...form, idProduct: e.target.value})}>
          <option value="">Seleccione Producto</option>
          {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        
        <input style={styles.input} type="number" placeholder="Monto Total ($)" onChange={e => setForm({...form, total: e.target.value})} />
        <button style={styles.btnPrimary} onClick={crearOrden}>Guardar Orden</button>
      </div>
      
      <div style={styles.tableResponsive}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.thRow}>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Usuario</th>
              <th style={styles.th}>Producto</th>
              <th style={styles.th}>Total</th>
              <th style={styles.th}>Estado</th>
              <th style={styles.th}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id} style={styles.tr}>
                <td style={styles.td}>#{o.id}</td>
                <td style={styles.td}>{o.user?.name || "N/A"}</td>
                <td style={styles.td}>{o.product?.name || "N/A"}</td>
                <td style={styles.td}>${o.total}</td>
                <td style={styles.td}>
                  <span style={o.state ? styles.badgeActive : styles.badgeInactive}>
                    {o.state ? "Activa" : "Inactiva"}
                  </span>
                </td>
                <td style={styles.td}>
                  <button style={styles.btnSecondary} onClick={() => cambiarEstado(o.id, o.state)}>
                    Alternar Estado
                  </button>
                  <button style={styles.btnDanger} onClick={() => eliminarOrden(o.id)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Reutilizamos el objeto de estilos definido en el componente superior para consistencia visual.
const styles = {
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    padding: "24px",
    marginBottom: "30px",
    fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
  },
  title: {
    margin: "0 0 20px 0",
    color: "#1e293b",
    fontSize: "20px",
    fontWeight: "600"
  },
  formGroup: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
    marginBottom: "24px"
  },
  input: {
    padding: "10px 14px",
    borderRadius: "6px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
    color: "#334155",
    outline: "none",
    flex: "1",
    minWidth: "180px",
    backgroundColor: "#f8fafc"
  },
  btnPrimary: {
    padding: "10px 20px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer"
  },
  btnDanger: {
    padding: "6px 12px",
    borderRadius: "4px",
    border: "none",
    backgroundColor: "#ef4444",
    color: "#ffffff",
    fontSize: "13px",
    cursor: "pointer"
  },
  btnSecondary: {
    padding: "6px 12px",
    borderRadius: "4px",
    border: "none",
    backgroundColor: "#475569",
    color: "#ffffff",
    fontSize: "13px",
    cursor: "pointer",
    marginRight: "6px"
  },
  tableResponsive: {
    overflowX: "auto"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "left"
  },
  thRow: {
    backgroundColor: "#f1f5f9",
    borderBottom: "2px solid #e2e8f0"
  },
  th: {
    padding: "12px 16px",
    color: "#475569",
    fontWeight: "600",
    fontSize: "14px"
  },
  tr: {
    borderBottom: "1px solid #edf2f7"
  },
  td: {
    padding: "12px 16px",
    color: "#334155",
    fontSize: "14px"
  },
  badgeActive: {
    padding: "4px 8px",
    borderRadius: "12px",
    backgroundColor: "#dcfce7",
    color: "#15803d",
    fontSize: "12px",
    fontWeight: "500"
  },
  badgeInactive: {
    padding: "4px 8px",
    borderRadius: "12px",
    backgroundColor: "#fee2e2",
    color: "#b91c1c",
    fontSize: "12px",
    fontWeight: "500"
  }
};