import Link from "next/link";

export default function Login() {
  return (
    <div className="px-4 md:px-8 pt-6 max-w-md mx-auto">
      <h1 className="text-2xl font-extrabold mb-4">Welcome back</h1>
      <form className="card p-5">
        <label>Email</label>
        <input className="field" type="email" placeholder="you@email.com" />
        <label>Password</label>
        <input className="field !mb-2" type="password" placeholder="Password" />
        <p className="text-sm mb-4 text-right"><Link href="/forgot-password" style={{ color: "var(--ac)" }}>Forgot password?</Link></p>
        <button type="button" className="btn w-full text-center">Log in</button>
        <button type="button" className="btn btn-g w-full text-center mt-3">Continue with Google</button>
        <p className="text-sm mt-4 text-center">New here? <Link href="/signup" style={{ color: "var(--ac)" }}>Create account</Link></p>
        <p className="text-xs mt-3 text-center" style={{ color: "var(--mu)" }}>Accounts connect to Supabase in Phase 4.</p>
      </form>
    </div>
  );
}
