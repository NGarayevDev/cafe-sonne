import LoginForm from "@/components/admin/LoginForm";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1e3a2a] to-[#2d5a3d] px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-[#c8973e] text-3xl font-bold mb-1" style={{ fontFamily: "Georgia, serif" }}>
            Café Sonne
          </h1>
          <p className="text-white/50 text-xs tracking-widest uppercase">Admin Panel</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
