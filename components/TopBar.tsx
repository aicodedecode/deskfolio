import Link from "next/link";
import { signOutAction } from "@/app/actions";

export default function TopBar() {
  return (
    <header className="top">
      <div className="container top-inner">
        <Link href="/tickets" className="brand">
          <span className="dot" />
          Deskfolio
        </Link>
        <form action={signOutAction}>
          <button className="btn ghost sm" type="submit">Sign out</button>
        </form>
      </div>
    </header>
  );
}
