import { Header } from "@/features/header";
import { Hero } from "@/features/home/hero";

export default function HomePage() {
  return (
    <>
      <Header />

      <main id="main-content">
        <Hero />
      </main>
    </>
  );
}