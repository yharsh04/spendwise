
import React, { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  ArrowDownLeft, ArrowUpRight, Bell, CalendarDays, Check, CircleHelp,
  CreditCard, LayoutDashboard, Plus, Search, Sparkles, Wallet, X,
  Trash2
} from "lucide-react";
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis
} from "recharts";
import TransactionModal from "./components/TransactionModal.jsx";
import TransactionTable from "./components/TransactionTable.jsx";
import { currency, monthLabel } from "./utils/format.js";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const api = axios.create({ baseURL: API });
const currentMonth = new Date().toISOString().slice(0, 7);

function StatCard({ label, value, hint, icon: Icon, tone, change }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        <div className={`stat-icon ${tone}`}>
          <Icon size={18} strokeWidth={1.8} />
        </div>
      </div>
      <div className="stat-value">{currency(value)}</div>
      <div className="stat-foot">
        <span>{hint}</span>
        {change && <span className="stat-change">{change}</span>}
      </div>
    </div>
  );
}

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({
    balance: 0,
    income: 0,
    expenses: 0,
    savingsRate: 0,
    categories: [],
    transactionCount: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [category, setCategory] = useState("All");
  const [month, setMonth] = useState(currentMonth);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const loadData = useCallback(async () => {
    try {
      setError("");

      const params = { month };

      if (type !== "all") params.type = type;
      if (category !== "All") params.category = category;
      if (search.trim()) params.search = search.trim();

      const [listResponse, summaryResponse] = await Promise.all([
        api.get("/transactions", { params }),
        api.get("/transactions/summary")
      ]);

      setTransactions(listResponse.data);
      setSummary(summaryResponse.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Couldn't reach the API. Check that the server and MongoDB are running."
      );
    } finally {
      setLoading(false);
    }
  }, [month, type, category, search]);

  useEffect(() => {
    const timer = setTimeout(loadData, 220);
    return () => clearTimeout(timer);
  }, [loadData]);

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const addNotification = (message) => {
    setNotifications((previous) => [
      {
        id: `${Date.now()}-${Math.random()}`,
        message,
        time: new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit"
        })
      },
      ...previous
    ].slice(0, 20));
  };

  const saveTransaction = async (payload) => {
    setSaving(true);

    try {
      const wasEditing = Boolean(editing);

      if (wasEditing) {
        await api.put(`/transactions/${editing._id}`, payload);
      } else {
        await api.post("/transactions", payload);
      }

      setModalOpen(false);
      setEditing(null);

      const message = wasEditing
        ? "Transaction updated"
        : "Transaction added";

      setToast(message);
      addNotification(message);

      await loadData();
    } catch (err) {
      throw new Error(
        err.response?.data?.message || "Unable to save transaction"
      );
    } finally {
      setSaving(false);
    }
  };

  const deleteTransaction = async (item) => {
    if (!window.confirm(`Delete "${item.title}"? This can't be undone.`)) {
      return;
    }

    try {
      await api.delete(`/transactions/${item._id}`);

      setToast("Transaction deleted");
      addNotification(`Deleted transaction: ${item.title}`);

      await loadData();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete transaction"
      );
    }
  };

  const openEdit = (item) => {
    setEditing(item);
    setModalOpen(true);
  };

  const openAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const goToWorkspace = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setSearch("");
    setType("all");
    setCategory("All");
    setMonth(currentMonth);
  };

  const chartData = useMemo(() => {
    const [year, monthNumber] = month.split("-").map(Number);
    const days = new Date(year, monthNumber, 0).getDate();

    return Array.from({ length: days }, (_, index) => {
      const day = index + 1;

      const daily = transactions.filter((item) => {
        const date = new Date(item.date);

        return (
          date.getDate() === day &&
          date.getMonth() === monthNumber - 1 &&
          date.getFullYear() === year
        );
      });

      return {
        day: String(day),
        expense: daily
          .filter((item) => item.type === "expense")
          .reduce((sum, item) => sum + item.amount, 0),
        income: daily
          .filter((item) => item.type === "income")
          .reduce((sum, item) => sum + item.amount, 0)
      };
    });
  }, [transactions, month]);

  const maxCategory = Math.max(
    ...summary.categories.map((item) => item.amount),
    1
  );

  const categories = [
    "All", "Food", "Transport", "Shopping", "Bills",
    "Health", "Entertainment", "Education", "Other"
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={goToWorkspace}>
          <span className="brand-mark"><Wallet size={19} /></span>
          <span>spendwise</span>
        </button>

        <div className="side-label">WORKSPACE</div>

        <button className="nav-item active" onClick={goToWorkspace}>
          <LayoutDashboard size={17} /> Overview
        </button>

        <button className="nav-item" onClick={openAdd}>
          <CreditCard size={17} /> Transactions
          <span className="nav-plus">+</span>
        </button>

        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <div className="note-spark"><Sparkles size={16} /></div>
            <strong>A little more clarity.</strong>
            <p>
              Small steps today make a meaningful difference tomorrow.
            </p>
          </div>

          <div className="profile">
            <div className="avatar">H</div>
            <div>
              <strong>My workspace</strong>
              <span>Personal account</span>
            </div>
            <span className="more-dots">···</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> <strong>Overview</strong>
          </div>

          <div className="top-actions">
            <span className="today-label">
              <CalendarDays size={15} />
              {new Intl.DateTimeFormat("en-IN", {
                day: "numeric",
                month: "short"
              }).format(new Date())}
            </span>

            <div className="notification-wrapper">
              <button
                className="icon-button notification"
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                onClick={() =>
                  setNotificationsOpen((previous) => !previous)
                }
              >
                <Bell size={18} />
                {notifications.length > 0 && <i />}
              </button>

              {notificationsOpen && (
                <div className="notification-panel">
                  <div className="notification-heading">
                    <strong>Notifications</strong>
                    <button
                      aria-label="Close notifications"
                      onClick={() => setNotificationsOpen(false)}
                    >
                      <X size={16} />
                    </button>
                  </div>

                  {notifications.length === 0 ? (
                    <div className="notification-empty">
                      <Bell size={25} />
                      <strong>You're all caught up</strong>
                      <span>
                        Your transaction activity will appear here.
                      </span>
                    </div>
                  ) : (
                    <>
                      <div className="notification-list">
                        {notifications.map((item) => (
                          <div
                            className="notification-item"
                            key={item.id}
                          >
                            <div className="notification-check">
                              <Check size={15} />
                            </div>
                            <div>
                              <strong>{item.message}</strong>
                              <span>{item.time}</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <button
                        className="clear-notifications"
                        onClick={() => setNotifications([])}
                      >
                        <Trash2 size={14} /> Clear all notifications
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>

            <div className="avatar top-avatar">H</div>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">YOUR FINANCIAL OVERVIEW</p>
              <h1>
                Good things start<br className="mobile-break" />
                with <span>being aware.</span>
              </h1>
              <p className="welcome-sub">
                A clearer picture of your money, all in one place.
              </p>
            </div>

            <button className="primary-button" onClick={openAdd}>
              <Plus size={17} /> Add transaction
            </button>
          </section>

          {error && (
            <div className="error-banner">
              <span>{error}</span>
              <button onClick={loadData}>Retry</button>
            </div>
          )}

          <section className="stats-grid">
            <StatCard
              label="Total balance"
              value={summary.balance}
              hint="Across all time"
              icon={Wallet}
              tone="lavender"
            />
            <StatCard
              label="Income this month"
              value={summary.income}
              hint="Money coming in"
              icon={ArrowDownLeft}
              tone="mint"
            />
            <StatCard
              label="Expenses this month"
              value={summary.expenses}
              hint="Money going out"
              icon={ArrowUpRight}
              tone="peach"
            />
            <StatCard
              label="Savings rate"
              value={`${summary.savingsRate}%`}
              hint="Income minus expenses"
              icon={Sparkles}
              tone="blue"
            />
          </section>

          <section className="content-grid">
            <div className="panel spending-panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">YOUR CASH FLOW</p>
                  <h2>Spending overview</h2>
                </div>

                <label className="month-select">
                  <CalendarDays size={15} />
                  <input
                    aria-label="Choose month"
                    type="month"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                  />
                </label>
              </div>

              <div className="chart-legend">
                <span><i className="legend-dot expense-dot" /> Expenses</span>
                <span><i className="legend-dot income-dot" /> Income</span>
              </div>

              <div className="chart-wrap">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={chartData}
                    margin={{ top: 8, right: 5, left: -18, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="expenseFill"
                        x1="0" y1="0" x2="0" y2="1"
                      >
                        <stop offset="0%" stopColor="#7771dc" stopOpacity={0.19} />
                        <stop offset="95%" stopColor="#7771dc" stopOpacity={0} />
                      </linearGradient>

                      <linearGradient
                        id="incomeFill"
                        x1="0" y1="0" x2="0" y2="1"
                      >
                        <stop offset="0%" stopColor="#53b99a" stopOpacity={0.14} />
                        <stop offset="95%" stopColor="#53b99a" stopOpacity={0} />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      stroke="#ececf1"
                      vertical={false}
                      strokeDasharray="3 5"
                    />

                    <XAxis
                      dataKey="day"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: "#9a9aa5", fontSize: 11 }}
                      interval={Math.max(0, Math.floor(chartData.length / 7) - 1)}
                    />

                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: "#9a9aa5", fontSize: 11 }}
                      tickFormatter={(v) =>
                        v >= 1000 ? `${Math.round(v / 1000)}k` : v
                      }
                    />

                    <Tooltip
                      formatter={(value) => currency(value)}
                      labelFormatter={(label) => `Day ${label}`}
                      contentStyle={{
                        border: "1px solid #ededf1",
                        borderRadius: 12,
                        boxShadow: "0 8px 30px #17172a12",
                        fontSize: 12
                      }}
                    />

                    <Area
                      type="monotone"
                      dataKey="expense"
                      name="Expenses"
                      stroke="#7771dc"
                      strokeWidth={2.3}
                      fill="url(#expenseFill)"
                    />

                    <Area
                      type="monotone"
                      dataKey="income"
                      name="Income"
                      stroke="#53b99a"
                      strokeWidth={2.3}
                      fill="url(#incomeFill)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-foot">
                <span>Daily activity in {monthLabel(month)}</span>
                <span>{transactions.length} transactions shown</span>
              </div>
            </div>

            <div className="panel category-panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">WHERE IT GOES</p>
                  <h2>By category</h2>
                </div>
                <button
                  className="subtle-icon"
                  aria-label="Category information"
                  title="Your expense breakdown by category"
                >
                  <CircleHelp size={17} />
                </button>
              </div>

              {summary.categories.length ? (
                <div className="category-content">
                  <div className="category-total">
                    <strong>{currency(summary.expenses)}</strong>
                    <span>Spent this month</span>
                  </div>

                  <div className="category-bars">
                    {summary.categories.slice(0, 5).map((item, index) => (
                      <div className="category-item" key={item.category}>
                        <div className="category-line">
                          <span>{item.category}</span>
                          <strong>{currency(item.amount)}</strong>
                        </div>
                        <div className="progress-track">
                          <div
                            style={{
                              width: `${(item.amount / maxCategory) * 100}%`
                            }}
                            className={`progress-fill fill-${index}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="category-empty">
                  <div className="category-empty-icon">◌</div>
                  <strong>Your spending story starts here</strong>
                  <span>Add expenses to see your category breakdown.</span>
                </div>
              )}
            </div>
          </section>

          <section className="panel transactions-panel">
            <div className="transactions-heading">
              <div>
                <p className="eyebrow">THE DETAILS</p>
                <h2>Recent transactions</h2>
                <p className="section-sub">
                  A closer look at where your money moves.
                </p>
              </div>

              <div className="transaction-tools">
                <label className="search-box">
                  <Search size={16} />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search transactions..."
                  />
                  <kbd>⌘ K</kbd>
                </label>

                <select
                  className="filter-select"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  aria-label="Filter type"
                >
                  <option value="all">All types</option>
                  <option value="expense">Expenses</option>
                  <option value="income">Income</option>
                </select>

                <select
                  className="filter-select category-filter"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  aria-label="Filter category"
                >
                  {categories.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>
            </div>

            {loading ? (
              <div className="loading-state">
                <div className="spinner" />
                Loading your transactions...
              </div>
            ) : (
              <TransactionTable
                items={transactions}
                onEdit={openEdit}
                onDelete={deleteTransaction}
              />
            )}

            <div className="list-footer">
              <span>
                Showing {transactions.length}{" "}
                {transactions.length === 1 ? "transaction" : "transactions"}
              </span>
              <span>
                Stored securely in your database <i className="secure-dot" />
              </span>
            </div>
          </section>

          <footer className="footer">
            <span>
              SpendWise <span className="footer-dot">·</span>
              A little more mindful, every day.
            </span>
            <span>Made for a clearer tomorrow.</span>
          </footer>
        </div>
      </main>

      <TransactionModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        onSave={saveTransaction}
        editing={editing}
        saving={saving}
      />

      {toast && (
        <div className="toast">
          <Check size={16} />{toast}
        </div>
      )}
    </div>
  );
}
