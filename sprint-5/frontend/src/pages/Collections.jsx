import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import Input from "../components/ui/Input";
import {
  createCollection,
  deleteCollection,
  fetchCollectionById,
  fetchCollections,
  removeGiftFromCollection,
  updateCollection,
} from "../api/collections";

export default function Collections() {
  const [collections, setCollections] = useState([]);
  const [selected, setSelected] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: "", description: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(true);

  async function loadCollections() {
    try {
      const data = await fetchCollections();
      setCollections(data.collections || []);
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    fetchCollections()
      .then((data) => {
        if (active) setCollections(data.collections || []);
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
        message: "Collection name must be at least 2 characters",
      });
      return;
    }

    try {
      if (editingId) {
        const res = await updateCollection(editingId, {
          name: form.name.trim(),
          description: form.description.trim(),
        });
        setStatus({ type: "success", message: res.message });
        if (selected?.id === editingId) {
          setSelected({ ...selected, ...res.collection });
        }
      } else {
        const res = await createCollection({
          name: form.name.trim(),
          description: form.description.trim(),
        });
        setStatus({ type: "success", message: res.message });
      }
      setForm({ name: "", description: "" });
      setEditingId(null);
      await loadCollections();
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    }
  }

  function startEdit(col) {
    setEditingId(col.id);
    setForm({ name: col.name, description: col.description || "" });
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this collection?")) return;
    try {
      const res = await deleteCollection(id);
      setStatus({ type: "success", message: res.message });
      if (selected?.id === id) setSelected(null);
      await loadCollections();
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    }
  }

  async function handleView(id) {
    try {
      const data = await fetchCollectionById(id);
      setSelected(data.collection);
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    }
  }

  async function handleRemoveGift(collectionId, giftId) {
    try {
      const res = await removeGiftFromCollection(collectionId, giftId);
      setStatus({ type: "success", message: res.message });
      await handleView(collectionId);
      await loadCollections();
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    }
  }

  return (
    <Container className="py-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#222222] sm:text-3xl">
            My Collections
          </h1>
          <p className="mt-1 text-sm text-[#6F6F6F]">
            Create, edit, view, and delete your personal gift collections.
          </p>
        </div>
        <Button as={Link} to="/explore" variant="outline">
          + Explore Gifts to Add
        </Button>
      </div>

      <div className="mt-4">
        <Alert type={status.type}>{status.message}</Alert>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Create / Edit Collection Form */}
        <Card className="h-fit">
          <h2 className="text-lg font-bold text-[#222222]">
            {editingId ? "Edit Collection" : "Create Collection"}
          </h2>
          <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
            <Input
              id="col-name"
              label="Collection Name"
              placeholder="e.g., Birthday Ideas"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="col-desc"
                className="text-sm font-medium text-slate-700"
              >
                Description
              </label>
              <textarea
                id="col-desc"
                rows={3}
                placeholder="Notes for this collection..."
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="w-full rounded-xl border border-[#E8E5E0] bg-white p-3 text-sm outline-none focus:border-brand-600"
              />
            </div>
            <div className="flex gap-2">
              <Button type="submit" className="flex-1">
                {editingId ? "Save Changes" : "Create Collection"}
              </Button>
              {editingId && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setEditingId(null);
                    setForm({ name: "", description: "" });
                  }}
                >
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </Card>

        {/* Collections List + Selected Collection View */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          {loading ? (
            <p className="text-sm text-[#6F6F6F]">Loading collections...</p>
          ) : collections.length === 0 ? (
            <Card className="text-center">
              <p className="font-semibold text-[#222222]">
                You don&apos;t have any collections yet.
              </p>
              <p className="mt-1 text-sm text-[#6F6F6F]">
                Use the form on the left to create your first gift collection.
              </p>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {collections.map((col) => (
                <Card key={col.id} className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-bold text-[#222222]">
                        {col.name}
                      </h3>
                      <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-700">
                        {col.gift_count ?? 0} Gifts
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-[#6F6F6F]">
                      {col.description || "No description provided."}
                    </p>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Button
                      type="button"
                      onClick={() => handleView(col.id)}
                      className="flex-1 text-sm"
                    >
                      View
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => startEdit(col)}
                      className="text-sm"
                    >
                      Edit
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => handleDelete(col.id)}
                      className="text-sm text-red-600 hover:bg-red-50"
                    >
                      Delete
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {selected && (
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-[#222222]">
                    {selected.name} — Saved Gifts
                  </h2>
                  <p className="text-sm text-[#6F6F6F]">
                    {selected.description}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setSelected(null)}
                >
                  Close
                </Button>
              </div>

              {selected.gifts?.length === 0 ? (
                <p className="mt-4 text-sm text-[#6F6F6F]">
                  No gifts saved in this collection yet. Visit Explore Gifts to
                  add some!
                </p>
              ) : (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {selected.gifts?.map((g) => (
                    <div
                      key={g.id}
                      className="flex items-center justify-between rounded-xl border border-[#E8E5E0] p-3"
                    >
                      <div>
                        <p className="font-semibold text-[#222222]">{g.name}</p>
                        <p className="text-xs font-bold text-brand-700">
                          Rs. {Number(g.price).toLocaleString()}
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => handleRemoveGift(selected.id, g.id)}
                        className="text-xs text-red-600 hover:bg-red-50"
                      >
                        Remove
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          )}
        </div>
      </div>
    </Container>
  );
}
