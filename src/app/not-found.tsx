import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-16 text-center sm:py-32">
      <p className="text-sm uppercase tracking-widest text-teal">404</p>
      <h1 className="mt-3 text-4xl font-semibold">This Page Isn’t Backed Up Here</h1>
      <p className="mx-auto mt-4 max-w-md text-mut">The page you’re looking for doesn’t exist or has moved.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn-fx rounded-xl bg-sky px-5 py-3 font-medium text-bg hover:bg-teal">Go Home</Link>
        <Link href="/search" className="rounded-xl border border-hair px-5 py-3 font-medium hover:border-sky/50">Search The Site</Link>
      </div>
    </Container>
  );
}
