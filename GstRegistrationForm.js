import React, { useState } from "react";

const GstRegistrationForm = () => {
  const [formData, setFormData] = useState({
    legalName: "",
    pan: "",
    email: "",
    mobile: "",
    businessType: "",
    address: "",
    bankAccount: "",
    ifsc: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("GST Registration Data:", formData);
    alert("Form submitted! Check console for data.");
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>GST Registration - Minimum Requirements</h2>
      <form style={styles.form} onSubmit={handleSubmit}>
        <label style={styles.label}>Legal Name of Business</label>
        <input
          style={styles.input}
          type="text"
          name="legalName"
          value={formData.legalName}
          onChange={handleChange}
          required
        />

        <label style={styles.label}>PAN</label>
        <input
          style={styles.input}
          type="text"
          name="pan"
          value={formData.pan}
          onChange={handleChange}
          required
        />

        <label style={styles.label}>Email</label>
        <input
          style={styles.input}
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label style={styles.label}>Mobile</label>
        <input
          style={styles.input}
          type="tel"
          name="mobile"
          value={formData.mobile}
          onChange={handleChange}
          required
        />

        <label style={styles.label}>Business Type</label>
        <select
          style={styles.input}
          name="businessType"
          value={formData.businessType}
          onChange={handleChange}
          required
        >
          <option value="">-- Select --</option>
          <option value="proprietorship">Proprietorship</option>
          <option value="partnership">Partnership</option>
          <option value="llp">LLP</option>
          <option value="company">Company</option>
          <option value="trust">Trust / NGO</option>
        </select>

        <label style={styles.label}>Business Address</label>
        <textarea
          style={styles.textarea}
          name="address"
          value={formData.address}
          onChange={handleChange}
          required
        />

        <label style={styles.label}>Bank Account Number</label>
        <input
          style={styles.input}
          type="text"
          name="bankAccount"
          value={formData.bankAccount}
          onChange={handleChange}
          required
        />

        <label style={styles.label}>IFSC Code</label>
        <input
          style={styles.input}
          type="text"
          name="ifsc"
          value={formData.ifsc}
          onChange={handleChange}
          required
        />

        <button style={styles.button} type="submit">
          Submit
        </button>
      </form>
    </div>
  );
};
const styles = {
  
  container: {
    maxWidth: "500px",
    margin: "20px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    background: "#f9f9f9",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    margin: "8px 0 4px",
    fontWeight: "bold",
  },
  input: {
    padding: "8px",
    border: "1px solid #ccc",
    borderRadius: "4px",
  },
  textarea: {
    padding: "8px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    minHeight: "60px",
  },
  button: {
    marginTop: "20px",
    padding: "10px",
    border: "none",
    borderRadius: "6px",
    background: "#007bff",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
  },
};


export default GstRegistrationForm;
