import { useEffect, useState } from "react";
import "./App.css";

const STATUSES = ["Pending", "Picking", "Packed", "Shipped"];

const initialOrders = [
  { id: "ORD-1001", customer: "Acme Corp", status: "Pending", priority: "High" },
  { id: "ORD-1002", customer: "Global Logistics", status: "Picking", priority: "Normal" },
  { id: "ORD-1003", customer: "Blue Sky Retail", status: "Packed", priority: "High" },
  { id: "ORD-1004", customer: "Sunrise Health", status: "Shipped", priority: "Normal" },
];

const STORAGE_KEY = "warehouse_orders_v1";

function App() {
  const [orders, setOrders] = useState(initialOrders);
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setOrders(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  }, [orders]);

  const filteredOrders =
    statusFilter === "All"
      ? orders
      : orders.filter((o) => o.status === statusFilter);

  const updateStatus = (id, status) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o))
    );
  };

  return (
    <div className="app">
      <header>
        <h1>Warehouse Fulfillment Dashboard</h1>
        <p>
          Lightweight React dashboard to track orders, status, and priority — designed
          to reflect real-world warehouse workflows.
        </p>
      </header>

      <section className="controls">
        <label>
          Filter by status:{" "}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </section>

      <section>
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Status</th>
              <th>Priority</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <tr
                key={order.id}
                className={order.priority === "High" ? "row-high-priority" : ""}
              >
                <td>{order.id}</td>
                <td>{order.customer}</td>
                <td>
                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order.id, e.target.value)}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
                <td>{order.priority}</td>
              </tr>
            ))}
            {filteredOrders.length === 0 && (
              <tr>
                <td colSpan={4} className="empty">
                  No orders match this filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default App;
