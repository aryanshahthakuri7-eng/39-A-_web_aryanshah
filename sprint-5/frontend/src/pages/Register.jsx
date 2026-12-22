import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Alert from "../components/ui/Alert";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import {
  ALLOWED_IMAGE_TYPES,
  MAX_IMAGE_BYTES,
  validateRegister,
} from "../utils/validators";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptedTerms: false,
  });
  const [avatarFile, setAvatarFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  function handleAvatarChange(e) {
    const chosen = e.target.files?.[0] || null;
    if (!chosen) {
      setAvatarFile(null);
      setPreview("");
      return;
    }
    if (!ALLOWED_IMAGE_TYPES.includes(chosen.type)) {
      setAvatarFile(null);
      setPreview("");
      setErrors((prev) => ({
        ...prev,
        avatar: "Choose a JPG, PNG, or WebP image",
      }));
      return;
    }
    if (chosen.size > MAX_IMAGE_BYTES) {
      setAvatarFile(null);
      setPreview("");
      setErrors((prev) => ({
        ...prev,
        avatar: "Profile picture must be smaller than 2 MB",
      }));
      return;
    }
    setErrors((prev) => ({ ...prev, avatar: "" }));
    setAvatarFile(chosen);
    setPreview(URL.createObjectURL(chosen));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const nextErrors = validateRegister({ ...form, avatarFile });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("name", form.name.trim());
      formData.append("email", form.email.trim());
      formData.append("password", form.password);
      formData.append("avatar", avatarFile);

      await register(formData);
      navigate("/login", { state: { registered: true } });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Create your account"
      subtitle="Join GiftGenie (profile picture required for users)"
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-brand-700 hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Alert type="error">{serverError}</Alert>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-slate-700">
            Profile Picture <span className="text-red-600">*</span>
          </label>
          <div className="flex items-center gap-4">
            {preview ? (
              <img
                src={preview}
                alt="Profile picture preview"
                className="h-16 w-16 shrink-0 rounded-full object-cover ring-2 ring-brand-600"
              />
            ) : (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-dashed border-slate-300 bg-brand-50 text-xs font-semibold text-brand-700">
                Photo
              </div>
            )}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleAvatarChange}
              aria-label="Profile Picture"
              className="w-full text-xs text-slate-600 file:mr-3 file:min-h-10 file:cursor-pointer file:rounded-xl file:border-0 file:bg-brand-600 file:px-3.5 file:font-semibold file:text-white hover:file:bg-brand-700"
            />
          </div>
          {errors.avatar && (
            <p className="text-sm text-red-600">{errors.avatar}</p>
          )}
        </div>

        <Input
          id="name"
          name="name"
          label="Full name"
          placeholder="Your name"
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />
        <Input
          id="email"
          name="email"
          type="email"
          label="Email"
          placeholder="you@example.com"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />
        <PasswordInput
          id="password"
          name="password"
          label="Password"
          autoComplete="new-password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />
        <PasswordInput
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm password"
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />

        <div className="flex flex-col gap-1">
          <label className="flex items-start gap-2.5 text-sm text-slate-700">
            <input
              type="checkbox"
              name="acceptedTerms"
              checked={form.acceptedTerms}
              onChange={handleChange}
              className="mt-0.5 h-4 w-4 accent-brand-600"
            />
            <span>
              I agree to the{" "}
              <Link
                to="/terms"
                className="font-semibold text-brand-700 hover:underline"
              >
                Terms and Conditions
              </Link>
            </span>
          </label>
          {errors.acceptedTerms && (
            <p className="text-sm text-red-600">{errors.acceptedTerms}</p>
          )}
        </div>

        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? "Creating account..." : "Create account"}
        </Button>
      </form>
    </AuthCard>
  );
}
