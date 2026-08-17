import { Header } from "@/features/header";
import { Hero } from "@/features/home/hero";
import { Announcements } from "@/features/home/announcements";

export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        <Hero />

        <Announcements />
      </main>
    </>
  );
}