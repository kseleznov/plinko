import { AuthForm } from "@/widgets/auth-form";

export default function SignIn() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <AuthForm type="sign-in" />;
    </div>
  );
}
