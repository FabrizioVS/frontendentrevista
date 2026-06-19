import { useEffect, useState } from "react";
import { get, post, remove } from "../api/api";

export default function ProductManager() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", price: "" });

  useEffect(() => { cargar(); }, []);

  const cargar = async () => {
    try {
      const data = await get("/products");
      setProducts(data);
    } catch (e) {
      console.error("Error al cargar productos", e);
    }
  };

  const guardar = async () => {
    try {
      await post("/products", { 
        ...form, 
        price: parseFloat(form.price) 
      });
      alert("Producto creado con éxito");
      cargar();
    } catch (e) {
      alert("Error al guardar producto");
    }
  };

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Gestión de Productos</h3>
      
      <div style={styles.formGroup}>
        <input style={styles.input} placeholder="Nombre del Producto" onChange={e => setForm({...form, name: e.target.value})} />
        <input style={styles.input} placeholder="Descripción" onChange={e => setForm({...form, description: e.target.value})} />
        <input style={styles.input} type="number" placeholder="Precio ($)" onChange={e => setForm({...form, price: e.target.value})} />
        <button style={styles.btnPrimary} onClick={guardar}>Crear Producto</button>
      </div>
      
      <div style={styles.tableResponsive}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.thRow}>
              <th style={styles.th}>Nombre</th>
              <th style={styles.th}>Precio</th>
              <th style={styles.th}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} style={styles.tr}>
                <td style={styles.td}>{p.name}</td>
                <td style={styles.td}>${p.price}</td>
                <td style={styles.td}>
                  <button style={styles.btnDanger} onClick={() => remove(`/products/${p.id}`).then(cargar)}>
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

// Estilos compartidos para una interfaz moderna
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
    cursor: "pointer",
    transition: "background-color 0.2s"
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