import { useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import Avatar from "../components/ui/Avatar";
import { useAuth } from "../hooks/useAuth";
import {
  deleteAdminUser,
  fetchAdminUsers,
  updateAdminUserRole,
} from "../api/adminUsers";

export default function AdminUsers() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(true);

  async function loadUsers() {
    try {
      const data = await fetchAdminUsers();
      setUsers(data.users || []);
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    fetchAdminUsers()
      .then((data) => {
        if (active) setUsers(data.users || []);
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

  async function handleRoleChange(id, newRole) {
    setStatus({ type: "", message: "" });
    try {
      const res = await updateAdminUserRole(id, newRole);
      setStatus({ type: "success", message: res.message });
      await loadUsers();
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    }
  }

  async function handleDelete(id, name) {
    if (!window.confirm(`Delete user "${name}"?`)) return;
    setStatus({ type: "", message: "" });
    try {
      const res = await deleteAdminUser(id);
      setStatus({ type: "success", message: res.message });
      await loadUsers();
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
          Admin User Management
        </h1>
        <p className="mt-1 text-sm text-[#6F6F6F]">
          View registered users, profile pictures, update roles, or remove
          accounts.
        </p>
      </div>

      <div className="mt-4">
        <Alert type={status.type}>{status.message}</Alert>
      </div>

      <Card className="mt-6">
        {loading ? (
          <p className="text-sm text-[#6F6F6F]">Loading users...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E8E5E0] bg-[#FAF9F7]">
                  <th className="p-3">User</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Joined</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => {
                  const isSelf = u.id === currentUser?.id;
                  return (
                    <tr key={u.id} className="border-b border-[#E8E5E0]">
                      <td className="p-3">
                        <div className="flex items-center gap-3">
                          <Avatar user={u} size="sm" />
                          <span className="font-semibold text-[#222222]">
                            {u.name} {isSelf && "(You)"}
                          </span>
                        </div>
                      </td>
                      <td className="p-3 text-[#6F6F6F]">{u.email}</td>
                      <td className="p-3">
                        <select
                          value={u.role}
                          disabled={isSelf}
                          onChange={(e) =>
                            handleRoleChange(u.id, e.target.value)
                          }
                          className="rounded-lg border border-[#E8E5E0] bg-white px-2.5 py-1.5 text-xs font-semibold capitalize disabled:opacity-60"
                        >
                          <option value="user">user</option>
                          <option value="admin">admin</option>
                        </select>
                      </td>
                      <td className="p-3 text-xs text-[#6F6F6F]">
                        {new Date(u.created_at).toLocaleString()}
                      </td>
                      <td className="p-3 text-right">
                        {!isSelf && (
                          <button
                            type="button"
                            onClick={() => handleDelete(u.id, u.name)}
                            className="font-semibold text-red-600 hover:underline"
                          >
                            Delete
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </Container>
  );
}
