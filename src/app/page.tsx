import { Header } from "@/features/header";
import { Hero } from "@/features/home/hero";
import { Announcements } from "@/features/home/announcements";
import {
  FeaturedPublications,
} from "@/features/home/publications";
import { AwardsFellowships } from "@/features/home/awards";
import { DigitalResources } from "@/features/home/digital-resources";
export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        <Hero />

        <Announcements />
        <FeaturedPublications />
         <AwardsFellowships />
         <DigitalResources />
      </main>
    </>
  );
}