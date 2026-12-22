import { useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import Input from "../components/ui/Input";
import {
  createCategory,
  createGift,
  createOccasion,
  deleteCategory,
  deleteGift,
  deleteOccasion,
  fetchAdminDashboard,
  fetchCategories,
  fetchGifts,
  fetchOccasions,
  updateCategory,
  updateGift,
  updateOccasion,
} from "../api/gifts";
import { giftImageUrl } from "../utils/urls";

const INITIAL_GIFT = {
  name: "",
  description: "",
  price: "",
  categoryId: "",
  occasionId: "",
  recipient: "Partner",
  interest: "Technology",
};

export default function AdminGifts() {
  const [tab, setTab] = useState("gifts");
  const [totals, setTotals] = useState(null);
  const [gifts, setGifts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [occasions, setOccasions] = useState([]);
  const [search, setSearch] = useState("");
  const [giftForm, setGiftForm] = useState(INITIAL_GIFT);
  const [giftImageFile, setGiftImageFile] = useState(null);
  const [fileInputKey, setFileInputKey] = useState(0);
  const [editingGiftId, setEditingGiftId] = useState(null);

  const [catName, setCatName] = useState("");
  const [editingCatId, setEditingCatId] = useState(null);
  const [occName, setOccName] = useState("");
  const [editingOccId, setEditingOccId] = useState(null);

  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(true);

  async function loadAll(searchQuery = search) {
    try {
      const [dashData, giftData, catData, occData] = await Promise.all([
        fetchAdminDashboard(),
        fetchGifts(searchQuery ? { search: searchQuery } : {}),
        fetchCategories(),
        fetchOccasions(),
      ]);
      setTotals(dashData.totals);
      setGifts(giftData.gifts || []);
      const cats = catData.categories || [];
      const occs = occData.occasions || [];
      setCategories(cats);
      setOccasions(occs);
      setGiftForm((prev) => ({
        ...prev,
        categoryId: prev.categoryId || String(cats[0]?.id || ""),
        occasionId: prev.occasionId || String(occs[0]?.id || ""),
      }));
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchAdminDashboard(),
      fetchGifts({}),
      fetchCategories(),
      fetchOccasions(),
    ])
      .then(([dashData, giftData, catData, occData]) => {
        if (!active) return;
        setTotals(dashData.totals);
        setGifts(giftData.gifts || []);
        const cats = catData.categories || [];
        const occs = occData.occasions || [];
        setCategories(cats);
        setOccasions(occs);
        setGiftForm((prev) => ({
          ...prev,
          categoryId: prev.categoryId || String(cats[0]?.id || ""),
          occasionId: prev.occasionId || String(occs[0]?.id || ""),
        }));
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

  async function handleGiftSubmit(e) {
    e.preventDefault();
    setStatus({ type: "", message: "" });
    if (
      !giftForm.name.trim() ||
      !giftForm.description.trim() ||
      !(Number(giftForm.price) > 0)
    ) {
      setStatus({
        type: "error",
        message: "Gift name, description, and a positive price are required.",
      });
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", giftForm.name.trim());
      formData.append("description", giftForm.description.trim());
      formData.append("price", String(Number(giftForm.price)));
      formData.append("categoryId", String(Number(giftForm.categoryId)));
      formData.append("occasionId", String(Number(giftForm.occasionId)));
      formData.append("recipient", giftForm.recipient);
      formData.append("interest", giftForm.interest);
      if (giftImageFile) {
        formData.append("image", giftImageFile);
      }

      const res = editingGiftId
        ? await updateGift(editingGiftId, formData)
        : await createGift(formData);

      setStatus({ type: "success", message: res.message });
      setEditingGiftId(null);
      setGiftImageFile(null);
      setFileInputKey((k) => k + 1);
      setGiftForm({
        ...INITIAL_GIFT,
        categoryId: String(categories[0]?.id || ""),
        occasionId: String(occasions[0]?.id || ""),
      });
      await loadAll();
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    }
  }

  function startEditGift(g) {
    setEditingGiftId(g.id);
    setGiftImageFile(null);
    setFileInputKey((k) => k + 1);
    setGiftForm({
      name: g.name,
      description: g.description,
      price: String(g.price),
      categoryId: String(g.category_id),
      occasionId: String(g.occasion_id),
      recipient: g.recipient,
      interest: g.interest,
    });
  }

  async function handleDeleteGift(id) {
    if (!window.confirm("Delete this gift?")) return;
    try {
      const res = await deleteGift(id);
      setStatus({ type: "success", message: res.message });
      await loadAll();
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    }
  }

  async function handleCategorySubmit(e) {
    e.preventDefault();
    try {
      const res = editingCatId
        ? await updateCategory(editingCatId, catName.trim())
        : await createCategory(catName.trim());
      setStatus({ type: "success", message: res.message });
      setCatName("");
      setEditingCatId(null);
      await loadAll();
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    }
  }

  async function handleDeleteCategory(id) {
    if (!window.confirm("Delete this category and its gifts?")) return;
    try {
      const res = await deleteCategory(id);
      setStatus({ type: "success", message: res.message });
      await loadAll();
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    }
  }

  async function handleOccasionSubmit(e) {
    e.preventDefault();
    try {
      const res = editingOccId
        ? await updateOccasion(editingOccId, occName.trim())
        : await createOccasion(occName.trim());
      setStatus({ type: "success", message: res.message });
      setOccName("");
      setEditingOccId(null);
      await loadAll();
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    }
  }

  async function handleDeleteOccasion(id) {
    if (!window.confirm("Delete this occasion and its gifts?")) return;
    try {
      const res = await deleteOccasion(id);
      setStatus({ type: "success", message: res.message });
      await loadAll();
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    }
  }

  return (
    <Container className="py-10">
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-brand-700">
          RBAC Protected &bull; Admin Only
        </p>
        <h1 className="mt-1 text-2xl font-bold text-[#222222] sm:text-3xl">
          GiftGenie Admin Management
        </h1>
        <p className="mt-1 text-sm text-[#6F6F6F]">
          Create, retrieve, update, and delete gifts (with image upload),
          categories, and occasions.
        </p>
      </div>

      {totals && (
        <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {[
            ["Gifts", totals.gifts],
            ["Categories", totals.categories],
            ["Occasions", totals.occasions],
            ["Collections", totals.collections],
            ["Recipients", totals.recipients],
            ["Users", totals.users],
          ].map(([label, value]) => (
            <Card key={label}>
              <p className="text-xs font-semibold uppercase text-[#6F6F6F]">
                {label}
              </p>
              <p className="mt-1 text-2xl font-bold text-brand-700">{value}</p>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-2">
        {["gifts", "categories", "occasions"].map((item) => (
          <Button
            key={item}
            type="button"
            variant={tab === item ? "primary" : "outline"}
            onClick={() => setTab(item)}
            className="capitalize"
          >
            Manage {item}
          </Button>
        ))}
      </div>

      <div className="mt-4">
        <Alert type={status.type}>{status.message}</Alert>
      </div>

      {loading ? (
        <p className="mt-6 text-sm text-[#6F6F6F]">Loading admin panel...</p>
      ) : tab === "gifts" ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <Card className="h-fit">
            <h2 className="text-lg font-bold text-[#222222]">
              {editingGiftId ? "Edit Gift" : "Add New Gift"}
            </h2>
            <form onSubmit={handleGiftSubmit} className="mt-4 flex flex-col gap-3">
              <Input
                id="gift-name"
                label="Gift Name"
                placeholder="e.g., Wireless Mouse"
                value={giftForm.name}
                onChange={(e) =>
                  setGiftForm({ ...giftForm, name: e.target.value })
                }
              />
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-slate-700">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={giftForm.description}
                  onChange={(e) =>
                    setGiftForm({ ...giftForm, description: e.target.value })
                  }
                  className="rounded-xl border border-[#E8E5E0] p-2.5 text-sm outline-none focus:border-brand-600"
                />
              </div>
              <Input
                id="gift-price"
                type="number"
                label="Price (Rs.)"
                placeholder="2500"
                value={giftForm.price}
                onChange={(e) =>
                  setGiftForm({ ...giftForm, price: e.target.value })
                }
              />

              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-slate-700">
                  Gift Image Upload (JPG, PNG, WebP)
                </label>
                <input
                  key={fileInputKey}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => setGiftImageFile(e.target.files?.[0] || null)}
                  className="w-full text-xs text-slate-600 file:mr-3 file:min-h-10 file:cursor-pointer file:rounded-xl file:border-0 file:bg-brand-600 file:px-3 file:font-semibold file:text-white hover:file:bg-brand-700"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <select
                  value={giftForm.categoryId}
                  onChange={(e) =>
                    setGiftForm({ ...giftForm, categoryId: e.target.value })
                  }
                  className="min-h-11 rounded-xl border border-[#E8E5E0] bg-white px-2.5 text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <select
                  value={giftForm.occasionId}
                  onChange={(e) =>
                    setGiftForm({ ...giftForm, occasionId: e.target.value })
                  }
                  className="min-h-11 rounded-xl border border-[#E8E5E0] bg-white px-2.5 text-sm"
                >
                  {occasions.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={giftForm.recipient}
                  onChange={(e) =>
                    setGiftForm({ ...giftForm, recipient: e.target.value })
                  }
                  className="min-h-11 rounded-xl border border-[#E8E5E0] bg-white px-2.5 text-sm"
                >
                  {["Friend", "Partner", "Family", "Colleague"].map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                <select
                  value={giftForm.interest}
                  onChange={(e) =>
                    setGiftForm({ ...giftForm, interest: e.target.value })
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
              <div className="mt-2 flex gap-2">
                <Button type="submit" className="flex-1">
                  {editingGiftId ? "Save Changes" : "Add Gift"}
                </Button>
                {editingGiftId && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setEditingGiftId(null);
                      setGiftImageFile(null);
                      setFileInputKey((k) => k + 1);
                      setGiftForm({
                        ...INITIAL_GIFT,
                        categoryId: String(categories[0]?.id || ""),
                        occasionId: String(occasions[0]?.id || ""),
                      });
                    }}
                  >
                    Cancel
                  </Button>
                )}
              </div>
            </form>
          </Card>

          <div className="lg:col-span-2">
            <Card>
              <div className="mb-4 flex gap-2">
                <input
                  type="text"
                  placeholder="Search gifts..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    loadAll(e.target.value);
                  }}
                  className="min-h-11 flex-1 rounded-xl border border-[#E8E5E0] px-3 text-sm outline-none focus:border-brand-600"
                />
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E8E5E0] bg-[#FAF9F7]">
                      <th className="p-3">Gift</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Price</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {gifts.map((g) => (
                      <tr key={g.id} className="border-b border-[#E8E5E0]">
                        <td className="p-3">
                          <div className="flex items-center gap-3">
                            <img
                              src={giftImageUrl(g.image)}
                              alt={g.name}
                              className="h-10 w-10 rounded-lg object-cover"
                            />
                            <span className="font-semibold">{g.name}</span>
                          </div>
                        </td>
                        <td className="p-3">{g.category_name}</td>
                        <td className="p-3 font-bold text-brand-700">
                          {g.formatted_price}
                        </td>
                        <td className="p-3 text-right">
                          <button
                            type="button"
                            onClick={() => startEditGift(g)}
                            className="mr-3 font-semibold text-brand-700 hover:underline"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteGift(g.id)}
                            className="font-semibold text-red-600 hover:underline"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </div>
      ) : tab === "categories" ? (
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <Card className="h-fit">
            <h2 className="text-lg font-bold">
              {editingCatId ? "Edit Category" : "Add Category"}
            </h2>
            <form
              onSubmit={handleCategorySubmit}
              className="mt-4 flex flex-col gap-3"
            >
              <Input
                id="cat-name"
                label="Category Name"
                placeholder="e.g., Home Decor"
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
              />
              <Button type="submit">
                {editingCatId ? "Save Changes" : "Add Category"}
              </Button>
            </form>
          </Card>

          <Card className="md:col-span-2">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E8E5E0] bg-[#FAF9F7]">
                  <th className="p-3">Category</th>
                  <th className="p-3">Gifts</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((c) => (
                  <tr key={c.id} className="border-b border-[#E8E5E0]">
                    <td className="p-3 font-semibold">{c.name}</td>
                    <td className="p-3">{c.gift_count}</td>
                    <td className="p-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingCatId(c.id);
                          setCatName(c.name);
                        }}
                        className="mr-3 font-semibold text-brand-700 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteCategory(c.id)}
                        className="font-semibold text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <Card className="h-fit">
            <h2 className="text-lg font-bold">
              {editingOccId ? "Edit Occasion" : "Add Occasion"}
            </h2>
            <form
              onSubmit={handleOccasionSubmit}
              className="mt-4 flex flex-col gap-3"
            >
              <Input
                id="occ-name"
                label="Occasion Name"
                placeholder="e.g., Housewarming"
                value={occName}
                onChange={(e) => setOccName(e.target.value)}
              />
              <Button type="submit">
                {editingOccId ? "Save Changes" : "Add Occasion"}
              </Button>
            </form>
          </Card>

          <Card className="md:col-span-2">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E8E5E0] bg-[#FAF9F7]">
                  <th className="p-3">Occasion</th>
                  <th className="p-3">Gifts</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {occasions.map((o) => (
                  <tr key={o.id} className="border-b border-[#E8E5E0]">
                    <td className="p-3 font-semibold">{o.name}</td>
                    <td className="p-3">{o.gift_count}</td>
                    <td className="p-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingOccId(o.id);
                          setOccName(o.name);
                        }}
                        className="mr-3 font-semibold text-brand-700 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteOccasion(o.id)}
                        className="font-semibold text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      )}
    </Container>
  );
}
