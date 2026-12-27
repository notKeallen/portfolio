import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="lost">
      <h1>There is no page at this address.</h1>
      <Link className="button button-solid" href="/">
        Go to the home page
      </Link>
    </main>
  );
}
