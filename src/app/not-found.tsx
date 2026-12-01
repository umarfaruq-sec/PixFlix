import Link from "next/link";
import { LogoMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] grid place-items-center text-center px-4">
      <div>
        <div className="flex justify-center mb-4"><LogoMark size={72} /></div>
        <h1 className="text-4xl font-extrabold gtext">404</h1>
        <p className="mt-2" style={{ color: "var(--mu)" }}>This scene is missing. The page you want does not exist.</p>
        <Link href="/" className="btn mt-5">Back to Home</Link>
      </div>
    </div>
  );
}
