import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ItemForm from "../components/ItemForm.jsx";
import { createItem } from "../services/item.service.js";

export default function ReportItem() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(item) {
    setSubmitting(true);
    setError("");
    try {
      const created = await createItem(item);
      navigate(`/items/${created._id}`);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="content-page">
      <div className="page-heading">
        <p className="eyebrow">MAKE A REPORT</p>
        <h1>Every detail helps.</h1>
        <p>Share what happened and give your campus community the clues they need to help.</p>
      </div>
      <ItemForm onSubmit={handleSubmit} submitting={submitting} error={error} />
    </section>
  );
}
