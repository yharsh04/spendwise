import React from "react";
import { ArrowDownLeft, ArrowUpRight, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { currency, shortDate } from "../utils/format.js";

const categoryIcon = {
  Food: "◒", Transport: "↗", Shopping: "◇", Bills: "▤", Health: "✳",
  Entertainment: "♫", Education: "▱", Salary: "↙", Freelance: "✦",
  Business: "▥", Investment: "⌁", Gift: "♡", Other: "○"
};

export default function TransactionTable({ items, onEdit, onDelete }) {
  if (!items.length) return (
    <div className="empty-state">
      <div className="empty-icon">↗</div>
      <h3>No transactions found</h3>
      <p>Try a different filter, or add your first transaction.</p>
    </div>
  );

  return (
    <div className="transaction-list">
      {items.map((item) => (
        <article className="transaction-row" key={item._id}>
          <div className={`transaction-symbol ${item.type}`}>
            {categoryIcon[item.category] || "○"}
          </div>
          <div className="transaction-main">
            <strong>{item.title}</strong>
            <span>{item.category} <i>·</i> {shortDate(item.date)}</span>
          </div>
          <div className={`transaction-amount ${item.type}`}>
            {item.type === "income" ? "+" : "−"}{currency(item.amount)}
          </div>
          <div className="row-actions">
            <button className="icon-button small" onClick={() => onEdit(item)} aria-label="Edit transaction"><Pencil size={15} /></button>
            <button className="icon-button small danger-hover" onClick={() => onDelete(item)} aria-label="Delete transaction"><Trash2 size={15} /></button>
          </div>
        </article>
      ))}
    </div>
  );
}
