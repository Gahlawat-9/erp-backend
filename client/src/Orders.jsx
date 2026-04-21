import { useEffect, useState } from "react";
import axios from "axios";

function Orders() {
  const [orders, setOrders] = useState([]);

  const [form, setForm] = useState({
    companyName: "",
    productName: "",
    quantity: "",
    rate: "",
    gst: ""
  });

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = () => {
    axios.get("http://localhost:5000/api/orders")
      .then(res => setOrders(res.data));
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    const totalAmount =
      form.quantity * form.rate +
      (form.quantity * form.rate * form.gst) / 100;

    await axios.post("http://localhost:5000/api/orders/create", {
      ...form,
      totalAmount
    });

    fetchOrders(); // refresh list
  };

  return (
    <div>
      <h2>Orders</h2>

      {/* FORM */}
      <input name="companyName" placeholder="Company" onChange={handleChange} />
      <input name="productName" placeholder="Product" onChange={handleChange} />
      <input name="quantity" placeholder="Quantity" onChange={handleChange} />
      <input name="rate" placeholder="Rate" onChange={handleChange} />
      <input name="gst" placeholder="GST" onChange={handleChange} />

      <button onClick={handleSubmit}>Create Order</button>

      {/* LIST */}
      {orders.map(order => (
        <div key={order._id} style={{border: "1px solid gray", margin: "10px", padding: "10px"}}>
          <p><b>Company:</b> {order.companyName}</p>
          <p><b>Product:</b> {order.productName}</p>
          <p><b>Quantity:</b> {order.quantity}</p>
          <p><b>Status:</b> {order.status}</p>
          <p><b>Paid:</b> {order.paidAmount}</p>
<p><b>Status:</b> {order.paymentStatus}</p>
        </div>
      ))}
    </div>
  );
}

export default Orders;