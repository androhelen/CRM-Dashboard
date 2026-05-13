import { useEffect, useState } from "react";
import {
  getCustomers,
  addCustomer,
  deleteCustomer,
  updateCustomer
} from "../services/api";

function Dashboard() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: ""
  });
  const [editId, setEditId] = useState(null);

  const fetchCustomers = async () => {
    const res = await getCustomers();
    setCustomers(res.data);
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = async () => {
    if (!form.name) return alert("Name required");

    if (editId) {
      await updateCustomer(editId, form);
      setEditId(null);
    } else {
      await addCustomer(form);
    }

    setForm({ name: "", email: "", phone: "", company: "" });
    fetchCustomers();
  };

  const handleDelete = async (id) => {
    await deleteCustomer(id);
    fetchCustomers();
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 p-6">

      {/* HEADER */}
      <h1 className="text-4xl font-extrabold text-center text-white mb-8 drop-shadow-lg">
         CRM Dashboard
      </h1>

      {/* FORM CARD */}
      <div className="bg-white/90 backdrop-blur-md shadow-xl rounded-2xl p-6 max-w-2xl mx-auto mb-8">
        <h2 className="text-2xl font-bold text-purple-600 mb-4">
          {editId ? "Update Customer" : "Add Customer"}
        </h2>

        <div className="grid grid-cols-2 gap-3">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Name"
            className="border p-2 rounded focus:ring-2 focus:ring-purple-400 outline-none" />
          <input name="email" value={form.email} onChange={handleChange} placeholder="Email"
            className="border p-2 rounded focus:ring-2 focus:ring-pink-400 outline-none" />
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone"
            className="border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none" />
          <input name="company" value={form.company} onChange={handleChange} placeholder="Company"
            className="border p-2 rounded focus:ring-2 focus:ring-green-400 outline-none" />
        </div>

        <button
          onClick={handleAdd}
          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105 text-white w-full mt-5 p-3 rounded-xl transition transform"
        >
          {editId ? "Update Customer" : "Add Customer"}
        </button>
      </div>

      {/* CUSTOMER LIST */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {customers.map((c) => (
          <div
            key={c._id}
            className="bg-white shadow-lg rounded-2xl p-4 hover:scale-105 transition transform border-t-4 border-purple-500"
          >
            <h2 className="text-lg font-bold text-purple-700">{c.name}</h2>
            <p className="text-sm text-gray-600">{c.email}</p>
            <p className="text-sm text-gray-600">{c.phone}</p>
            <p className="text-sm text-gray-600">{c.company}</p>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => {
                  setForm({
                    name: c.name,
                    email: c.email,
                    phone: c.phone,
                    company: c.company
                  });
                  setEditId(c._id);
                }}
                className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-lg"
              >
                ✏️ Edit
              </button>

              <button
                onClick={() => handleDelete(c._id)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
              >
                🗑 Delete
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Dashboard;