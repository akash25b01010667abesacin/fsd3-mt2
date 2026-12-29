import { useState } from "react";

const categories = ["Electronics", "ID Card", "Books", "Bags", "Accessories", "Other"];

function today() {
  const date = new Date();
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return localDate.toISOString().slice(0, 10);
}

export default function ItemForm({ onSubmit, submitting, error }) {
  const [form, setForm] = useState({
    itemName: "",
    description: "",
    reportType: "Lost",
    category: "",
    location: "",
    reportDate: today(),
    studentName: "",
    rollNumber: "",
    contactEmail: ""
  });

  function handleChange(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({ ...form, reportDate: new Date(`${form.reportDate}T12:00:00`).toISOString() });
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="form-section">
        <h2>About the item</h2>
        <div className="form-grid">
          <label className="field field-full">
            <span>Item name</span>
            <input name="itemName" value={form.itemName} onChange={handleChange} placeholder="e.g. Blue water bottle" maxLength="120" required />
          </label>
          <label className="field">
            <span>Report type</span>
            <select name="reportType" value={form.reportType} onChange={handleChange} required>
              <option>Lost</option><option>Found</option>
            </select>
          </label>
          <label className="field">
            <span>Category</span>
            <select name="category" value={form.category} onChange={handleChange} required>
              <option value="">Choose a category</option>
              {categories.map((category) => <option key={category}>{category}</option>)}
            </select>
          </label>
          <label className="field">
            <span>Location</span>
            <input name="location" value={form.location} onChange={handleChange} placeholder="Where was it last seen?" maxLength="160" required />
          </label>
          <label className="field">
            <span>Date</span>
            <input type="date" name="reportDate" value={form.reportDate} onChange={handleChange} required />
          </label>
          <label className="field field-full">
            <span>Description</span>
            <textarea name="description" value={form.description} onChange={handleChange} placeholder="Add identifying details, color, brand, or other helpful clues." rows="4" maxLength="2000" required />
          </label>
        </div>
      </div>
      <div className="form-section">
        <h2>Your contact details</h2>
        <div className="form-grid">
          <label className="field">
            <span>Student name</span>
            <input name="studentName" value={form.studentName} onChange={handleChange} autoComplete="name" required />
          </label>
          <label className="field">
            <span>Roll number</span>
            <input name="rollNumber" value={form.rollNumber} onChange={handleChange} required />
          </label>
          <label className="field field-full">
            <span>Contact email</span>
            <input type="email" name="contactEmail" value={form.contactEmail} onChange={handleChange} autoComplete="email" required />
          </label>
        </div>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="form-actions">
        <p>Your report will be visible to the campus community.</p>
        <button className="button button-primary" type="submit" disabled={submitting}>
          {submitting ? "Submitting…" : "Submit report"} <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
