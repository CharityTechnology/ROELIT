import { LoginForm } from "@/features/auth/components/login-form";

export default function Page() {
  return (
    <LoginForm
      error="Incorrect email or password. 3 attempts left before your account locks for 15 minutes."
      passwordError="Incorrect password"
    />
  );
}
