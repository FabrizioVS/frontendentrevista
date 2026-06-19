import OrderManager from "./components/order";
import ProductManager from "./components/product";

export default function App() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Panel Administrativo</h1>
      <hr />
      <ProductManager />
      <hr />
      <OrderManager />
    </div>
  );
}