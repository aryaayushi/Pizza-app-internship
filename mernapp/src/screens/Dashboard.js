import React, { useEffect, useState } from "react";
import axios from "axios";

export default function InventoryAdmin() {
  const [inventory, setInventory] = useState([]);
  const [form, setForm] = useState({ category: "", name: "", stock: 0, threshold: 20 });

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    const res = await axios.get("/api/inventory");
    setInventory(res.data);
  };

  const addItem = async () => {
    await axios.post("/api/inventory", form);
    setForm({ category: "", name: "", stock: 0, threshold: 20 });
    fetchInventory();
  };

  const updateStock = async (id, stock) => {
    await axios.put(`/api/inventory/${id}`, { stock });
    fetchInventory();
  };

  return (
    <div className="container mt-3">
      <h3>Inventory Management</h3>
      
      {/* Add Item Form */}
      <div className="mb-3">
        <input
          type="text"
          placeholder="Category (base/sauce/cheese/veggies/meat)"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />
        <input
          type="text"
          placeholder="Item Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Stock"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
        />
        <button className="btn btn-success ms-2" onClick={addItem}>Add Item</button>
      </div>

      {/* Inventory Table */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Category</th>
            <th>Name</th>
            <th>Stock</th>
            <th>Threshold</th>
            <th>Update</th>
          </tr>
        </thead>
        <tbody>
          {inventory.map((item) => (
            <tr key={item._id} className={item.stock < item.threshold ? "table-danger" : ""}>
              <td>{item.category}</td>
              <td>{item.name}</td>
              <td>{item.stock}</td>
              <td>{item.threshold}</td>
              <td>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => updateStock(item._id, item.stock - 1)}
                >
                  -1
                </button>
                <button
                  className="btn btn-secondary btn-sm ms-1"
                  onClick={() => updateStock(item._id, item.stock + 1)}
                >
                  +1
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
