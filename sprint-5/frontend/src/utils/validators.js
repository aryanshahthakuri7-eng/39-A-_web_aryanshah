const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

export function validateLogin({ email, password }) {
  const errors = {};
  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  if (!password) {
    errors.password = "Password is required";
  } else if (password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }
  return errors;
}

export function validateRegister({
  name,
  email,
  password,
  confirmPassword,
  avatarFile,
  acceptedTerms,
}) {
  const errors = {};
  const trimmedName = name.trim();
  if (!trimmedName) {
    errors.name = "Full name is required";
  } else if (trimmedName.length < 2) {
    errors.name = "Name must be at least 2 characters";
  } else if (trimmedName.length > 100) {
    errors.name = "Name must be at most 100 characters";
  }

  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }

  if (!password) {
    errors.password = "Password is required";
  } else if (password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  } else if (password.length > 72) {
    errors.password = "Password must be at most 72 characters";
  }

  if (!confirmPassword) {
    errors.confirmPassword = "Please confirm your password";
  } else if (confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match";
  }

  if (!avatarFile) {
    errors.avatar = "Profile picture is required";
  } else if (!ALLOWED_IMAGE_TYPES.includes(avatarFile.type)) {
    errors.avatar = "Choose a JPG, PNG, or WebP image";
  } else if (avatarFile.size > MAX_IMAGE_BYTES) {
    errors.avatar = "Profile picture must be smaller than 2 MB";
  }

  if (!acceptedTerms) {
    errors.acceptedTerms = "You must accept the Terms and Conditions";
  }
  return errors;
}
