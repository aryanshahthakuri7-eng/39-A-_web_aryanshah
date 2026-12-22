import { useState } from "react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Alert from "../components/ui/Alert";
import AvatarUploader from "../components/profile/AvatarUploader";
import { useAuth } from "../hooks/useAuth";
import { updateProfileName } from "../api/profile";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [saving, setSaving] = useState(false);

  async function handleNameSave(e) {
    e.preventDefault();
    setStatus({ type: "", message: "" });
    if (name.trim().length < 2) {
      setStatus({ type: "error", message: "Name must be at least 2 characters" });
      return;
    }
    setSaving(true);
    try {
      const data = await updateProfileName(name.trim());
      updateUser(data.user);
      setStatus({ type: "success", message: data.message });
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setSaving(false);
    }
  }

  return (
    <Container className="py-8 sm:py-12">
      <h1 className="text-2xl font-bold text-[#222222] sm:text-3xl">
        Your Profile
      </h1>
      <p className="mt-1 text-sm text-[#6F6F6F]">
        Manage your profile picture and account information.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold text-[#222222]">
            Profile Picture
          </h2>
          <p className="mt-1 text-sm text-[#6F6F6F]">
            JPG, PNG or WebP, up to 2 MB.
          </p>
          <div className="mt-4">
            <AvatarUploader />
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-[#222222]">
            Account Details
          </h2>
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2.5 text-sm">
            <dt className="text-[#6F6F6F]">Email</dt>
            <dd className="break-all font-medium text-[#222222]">
              {user.email}
            </dd>
            <dt className="text-[#6F6F6F]">Role</dt>
            <dd className="font-semibold capitalize text-brand-700">
              {user.role}
            </dd>
            <dt className="text-[#6F6F6F]">Created</dt>
            <dd className="text-[#222222]">
              {new Date(user.created_at).toLocaleString()}
            </dd>
          </dl>

          <form
            onSubmit={handleNameSave}
            className="mt-6 flex flex-col gap-3 border-t border-[#E8E5E0] pt-5"
          >
            <Alert type={status.type}>{status.message}</Alert>
            <Input
              id="profile-name"
              label="Update Display Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Button type="submit" disabled={saving} className="w-fit">
              {saving ? "Saving..." : "Save Name"}
            </Button>
          </form>
        </Card>
      </div>
    </Container>
  );
}
