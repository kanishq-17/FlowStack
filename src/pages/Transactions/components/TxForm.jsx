import { useState, useEffect } from "react";

const TAGS = ["Housing", "Food", "Transport", "Shopping", "Subscriptions", "Health", "Entertainment", "Utilities", "Other"];
const PAYMENT_METHODS = ["UPI", "Credit Card", "Debit Card", "Bank Transfer", "Cash"];

const emptyForm = {
  date: new Date().toISOString().slice(0, 10),
  amount: "",
  type: "expense",
  tag: "Food",
  item: "",
  quantity: 1,
  paymentMethod: "UPI",
  note: "",
};

export default function TxForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || emptyForm);

  useEffect(() => {
    if (initial) setForm(initial);
  }, [initial]);

  function handleChange(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit() {
    if (!form.amount || !form.date) return;
    onSave({ ...form, amount: Number(form.amount) });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md bg-dark-surface rounded-2xl border border-dark-border p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-heading font-semibold text-white text-base">
            {initial ? "Edit Transaction" : "Add Transaction"}
          </h3>
          <button onClick={onCancel} className="text-gray-500 hover:text-white transition-colors text-lg">×</button>
        </div>

        <div className="space-y-3">
          {/* Type toggle */}
          <div className="flex gap-2">
            {["expense", "income"].map((t) => (
              <button
                key={t}
                onClick={() => handleChange("type", t)}
                className={`flex-1 py-2 rounded-xl text-sm font-body font-medium border capitalize transition-all ${
                  form.type === t
                    ? t === "expense" ? "bg-danger/10 text-danger border-danger/30" : "bg-success/10 text-success border-success/30"
                    : "text-gray-500 border-dark-border hover:border-gray-500"
                }`}
              >
                {t === "expense" ? "↑ Expense" : "↓ Income"}
              </button>
            ))}
          </div>

          {/* Amount + Date row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-body text-gray-500 mb-1.5">Amount (₹)</label>
              <input
                type="number"
                placeholder="0"
                value={form.amount}
                onChange={(e) => handleChange("amount", e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-dark-elevated border border-dark-border text-white font-mono text-sm placeholder:text-gray-600 focus:outline-none focus:border-indigo transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-body text-gray-500 mb-1.5">Date</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => handleChange("date", e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-dark-elevated border border-dark-border text-white font-body text-sm focus:outline-none focus:border-indigo transition-colors"
              />
            </div>
          </div>

          {form.type === "expense" && (
            <>
              {/* Item + Quantity */}
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block text-xs font-body text-gray-500 mb-1.5">Item</label>
                  <input
                    type="text"
                    placeholder="Groceries, Netflix..."
                    value={form.item}
                    onChange={(e) => handleChange("item", e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-dark-elevated border border-dark-border text-white font-body text-sm placeholder:text-gray-600 focus:outline-none focus:border-indigo transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-body text-gray-500 mb-1.5">Qty</label>
                  <input
                    type="number"
                    value={form.quantity}
                    onChange={(e) => handleChange("quantity", Number(e.target.value))}
                    className="w-full px-3 py-2.5 rounded-xl bg-dark-elevated border border-dark-border text-white font-mono text-sm focus:outline-none focus:border-indigo transition-colors"
                  />
                </div>
              </div>

              {/* Tag */}
              <div>
                <label className="block text-xs font-body text-gray-500 mb-1.5">Category</label>
                <div className="flex flex-wrap gap-1.5">
                  {TAGS.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => handleChange("tag", tag)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-body border transition-all ${
                        form.tag === tag
                          ? "bg-indigo/10 text-indigo-400 border-indigo/30"
                          : "text-gray-500 border-dark-border hover:border-gray-500"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Payment Method */}
          <div>
            <label className="block text-xs font-body text-gray-500 mb-1.5">Payment Method</label>
            <div className="flex flex-wrap gap-1.5">
              {PAYMENT_METHODS.map((pm) => (
                <button
                  key={pm}
                  onClick={() => handleChange("paymentMethod", pm)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-body border transition-all ${
                    form.paymentMethod === pm
                      ? "bg-indigo/10 text-indigo-400 border-indigo/30"
                      : "text-gray-500 border-dark-border hover:border-gray-500"
                  }`}
                >
                  {pm}
                </button>
              ))}
            </div>
          </div>

          {/* Note */}
          <div>
            <label className="block text-xs font-body text-gray-500 mb-1.5">Note (optional)</label>
            <input
              type="text"
              placeholder="Quick note..."
              value={form.note}
              onChange={(e) => handleChange("note", e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-dark-elevated border border-dark-border text-white font-body text-sm placeholder:text-gray-600 focus:outline-none focus:border-indigo transition-colors"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-6">
          <button onClick={onCancel} className="flex-1 py-2.5 rounded-xl text-sm font-body font-medium text-gray-400 border border-dark-border hover:border-gray-500 transition-colors">
            Cancel
          </button>
          <button onClick={handleSubmit} className="flex-1 py-2.5 rounded-xl text-sm font-body font-semibold bg-gradient-to-r from-indigo to-cyan text-white hover:scale-[1.01] transition-all">
            {initial ? "Save Changes" : "Add Transaction"}
          </button>
        </div>
      </div>
    </div>
  );
}
