import Link from "next/link";

export default function Signup() {
  return (
    <div className="px-4 md:px-8 pt-6 max-w-md mx-auto">
      <h1 className="text-2xl font-extrabold mb-4">Create your account</h1>
      <form className="card p-5">
        <label>Username</label>
        <input className="field" placeholder="Username" />
        <label>Email</label>
        <input className="field" type="email" placeholder="you@email.com" />
        <label>Password</label>
        <input className="field" type="password" placeholder="Password" />
        <button type="button" className="btn w-full text-center">Sign up</button>
        <button type="button" className="btn btn-g w-full text-center mt-3">Continue with Google</button>
        <p className="text-sm mt-4 text-center"><Link href="/login" style={{ color: "var(--ac)" }}>Log in</Link></p>
        <p className="text-xs mt-3 text-center" style={{ color: "var(--mu)" }}>Accounts connect to Supabase in Phase 4.</p>
      </form>
    </div>
  );
}
