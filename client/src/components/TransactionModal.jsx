import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

const categories = {
  expense: ["Food", "Transport", "Shopping", "Bills", "Health", "Entertainment", "Education", "Other"],
  income: ["Salary", "Freelance", "Business", "Investment", "Gift", "Other"]
};

const today = () => new Date().toISOString().slice(0, 10);

export default function TransactionModal({ open, onClose, onSave, editing, saving }) {
  const [form, setForm] = useState({
    title: "", amount: "", type: "expense", category: "Food", date: today(), note: ""
  });
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setForm(editing ? {
      title: editing.title,
      amount: String(editing.amount),
      type: editing.type,
      category: editing.category,
      date: new Date(editing.date).toISOString().slice(0, 10),
      note: editing.note || ""
    } : {
      title: "", amount: "", type: "expense", category: "Food", date: today(), note: ""
    });
    setError("");
  }, [open, editing]);

  if (!open) return null;

  const update = (key, value) => setForm((current) => ({
    ...current,
    [key]: value,
    ...(key === "type" ? { category: categories[value][0] } : {})
  }));

  const submit = async (event) => {
    event.preventDefault();
    if (!form.title.trim()) return setError("Give this transaction a name.");
    if (!Number.isFinite(Number(form.amount)) || Number(form.amount) <= 0) return setError("Enter an amount greater than zero.");
    try {
      await onSave({ ...form, amount: Number(form.amount) });
    } catch (err) {
      setError(err.message || "Unable to save transaction.");
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-heading">
          <div>
            <p className="eyebrow">YOUR MONEY, YOUR CLARITY</p>
            <h2 id="modal-title">{editing ? "Edit transaction" : "Add a transaction"}</h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close"><X size={19} /></button>
        </div>
        <form onSubmit={submit} className="transaction-form">
          <div className="type-switch">
            {["expense", "income"].map((type) => (
              <button type="button" key={type} className={form.type === type ? "selected" : ""}
                onClick={() => update("type", type)}>
                {type === "expense" ? "Expense" : "Income"}
              </button>
            ))}
          </div>
          <label className="field-label">Amount
            <div className="amount-input"><span>₹</span><input autoFocus type="number" min="0.01" step="0.01"
              placeholder="0.00" value={form.amount} onChange={(e) => update("amount", e.target.value)} /></div>
          </label>
          <label className="field-label">Name
            <input required maxLength="80" placeholder="e.g. Coffee with friends" value={form.title}
              onChange={(e) => update("title", e.target.value)} />
          </label>
          <div className="form-grid">
            <label className="field-label">Category
              <select value={form.category} onChange={(e) => update("category", e.target.value)}>
                {categories[form.type].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="field-label">Date
              <input type="date" value={form.date} onChange={(e) => update("date", e.target.value)} />
            </label>
          </div>
          <label className="field-label">Note <span className="optional">Optional</span>
            <textarea rows="2" maxLength="240" placeholder="Add a little context..." value={form.note}
              onChange={(e) => update("note", e.target.value)} />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button className="primary-button modal-submit" disabled={saving} type="submit">
            {saving ? "Saving..." : editing ? "Save changes" : "Add transaction"}
          </button>
        </form>
      </section>
    </div>
  );
}
