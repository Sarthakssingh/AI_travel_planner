import AuthForm from '../../components/AuthForm';

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
      <AuthForm type="register" />
    </main>
  );
}