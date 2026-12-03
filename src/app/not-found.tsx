import Link from "next/link";
import { notFound } from "@/data/store";

export default function NotFound() {
  return (
    <main className="container-page grid min-h-screen place-content-center gap-4 text-center">
      <h1 className="display text-6xl">{notFound.title}</h1>
      <p className="text-muted">{notFound.text}</p>
      <Link href="/loja" className="btn btn-primary justify-self-center">{notFound.button}</Link>
    </main>
  );
}
