import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import Input from "../components/ui/Input";
import {
  createRecipient,
  deleteRecipient,
  fetchRecipients,
  updateRecipient,
} from "../api/recipients";

const INITIAL = {
  name: "",
  relationship: "Partner",
  occasion: "Birthday",
  budget: "Rs. 3,000–5,000",
  interest: "Technology",
  notes: "",
};

export default function Recipients() {
  const [recipients, setRecipients] = useState([]);
  const [form, setForm] = useState(INITIAL);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(true);

  async function loadRecipients() {
    try {
      const data = await fetchRecipients();
      setRecipients(data.recipients || []);
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    fetchRecipients()
      .then((data) => {
        if (active) setRecipients(data.recipients || []);
      })
      .catch((err) => {
        if (active) setStatus({ type: "error", message: err.message });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: "", message: "" });
    if (form.name.trim().length < 2) {
      setStatus({
        type: "error",
        message: "Recipient name must be at least 2 characters",
      });
      return;
    }

    try {
      const payload = {
        ...form,
        name: form.name.trim(),
        notes: form.notes.trim(),
      };
      const res = editingId
        ? await updateRecipient(editingId, payload)
        : await createRecipient(payload);
      setStatus({ type: "success", message: res.message });
      setForm(INITIAL);
      setEditingId(null);
      await loadRecipients();
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    }
  }

  function startEdit(rec) {
    setEditingId(rec.id);
    setForm({
      name: rec.name,
      relationship: rec.relationship,
      occasion: rec.occasion,
      budget: rec.budget,
      interest: rec.interest,
      notes: rec.notes || "",
    });
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this saved recipient?")) return;
    try {
      const res = await deleteRecipient(id);
      setStatus({ type: "success", message: res.message });
      await loadRecipients();
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    }
  }

  return (
    <Container className="py-10">
      <div>
        <h1 className="text-2xl font-bold text-[#222222] sm:text-3xl">
          Saved Recipients
        </h1>
        <p className="mt-1 text-sm text-[#6F6F6F]">
          Save people you buy gifts for and jump straight to tailored
          recommendations.
        </p>
      </div>

      <div className="mt-4">
        <Alert type={status.type}>{status.message}</Alert>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="h-fit">
          <h2 className="text-lg font-bold text-[#222222]">
            {editingId ? "Edit Recipient" : "Add Recipient"}
          </h2>
          <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3">
            <Input
              id="rec-name"
              label="Recipient Name"
              placeholder="e.g., Mom, Sita, Aarav"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-slate-700">
                  Relationship
                </label>
                <select
                  value={form.relationship}
                  onChange={(e) =>
                    setForm({ ...form, relationship: e.target.value })
                  }
                  className="min-h-11 rounded-xl border border-[#E8E5E0] bg-white px-2.5 text-sm"
                >
                  {["Friend", "Partner", "Family", "Colleague"].map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-slate-700">
                  Occasion
                </label>
                <select
                  value={form.occasion}
                  onChange={(e) =>
                    setForm({ ...form, occasion: e.target.value })
                  }
                  className="min-h-11 rounded-xl border border-[#E8E5E0] bg-white px-2.5 text-sm"
                >
                  {[
                    "Birthday",
                    "Anniversary",
                    "Graduation",
                    "Wedding",
                    "Celebration",
                    "Just Because",
                  ].map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-slate-700">
                  Budget
                </label>
                <select
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  className="min-h-11 rounded-xl border border-[#E8E5E0] bg-white px-2.5 text-sm"
                >
                  {[
                    "Under Rs. 1,000",
                    "Rs. 1,000–3,000",
                    "Rs. 3,000–5,000",
                    "Rs. 5,000+",
                  ].map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-slate-700">
                  Interest
                </label>
                <select
                  value={form.interest}
                  onChange={(e) =>
                    setForm({ ...form, interest: e.target.value })
                  }
                  className="min-h-11 rounded-xl border border-[#E8E5E0] bg-white px-2.5 text-sm"
                >
                  {[
                    "Technology",
                    "Fitness",
                    "Books",
                    "Fashion",
                    "Travel",
                    "Music",
                    "Art",
                    "Food",
                    "Gaming",
                  ].map((i) => (
                    <option key={i} value={i}>
                      {i}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <Input
              id="rec-notes"
              label="Notes (Optional)"
              placeholder="e.g., Likes wireless audio"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />

            <div className="mt-2 flex gap-2">
              <Button type="submit" className="flex-1">
                {editingId ? "Save Changes" : "Save Recipient"}
              </Button>
              {editingId && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setEditingId(null);
                    setForm(INITIAL);
                  }}
                >
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </Card>

        <div className="lg:col-span-2">
          {loading ? (
            <p className="text-sm text-[#6F6F6F]">Loading recipients...</p>
          ) : recipients.length === 0 ? (
            <Card className="text-center">
              <p className="font-semibold text-[#222222]">
                No saved recipients yet
              </p>
              <p className="mt-1 text-sm text-[#6F6F6F]">
                Add a friend, partner, or family member on the left to find
                matched gifts in one click.
              </p>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {recipients.map((rec) => {
                const recQuery = new URLSearchParams({
                  recipient: rec.relationship,
                  occasion: rec.occasion,
                  budget: rec.budget,
                  interest: rec.interest,
                }).toString();

                return (
                  <Card key={rec.id} className="flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-lg font-bold text-[#222222]">
                          {rec.name}
                        </h3>
                        <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                          {rec.relationship}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-[#6F6F6F]">
                        {rec.occasion} &bull; {rec.budget} &bull; {rec.interest}
                      </p>
                      {rec.notes && (
                        <p className="mt-2 text-sm text-[#6F6F6F]">
                          {rec.notes}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex gap-2">
                      <Button
                        as={Link}
                        to={`/recommendations?${recQuery}`}
                        className="flex-1 text-xs"
                      >
                        Find Gifts
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => startEdit(rec)}
                        className="text-xs"
                      >
                        Edit
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => handleDelete(rec.id)}
                        className="text-xs text-red-600 hover:bg-red-50"
                      >
                        Delete
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </Container>
  );
}
