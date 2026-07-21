// export function Branding() {
//   return (
//     <div className="py-6">
//       Branding Area
//     </div>
//   );
// }
import { PageContainer } from "@/components/layout";
import { LogoBlock } from "./LogoBlock";

export function Branding() {
  return (
    <section className="border-b bg-background">
      <PageContainer>
        <div className="flex items-center py-6">
          <LogoBlock />
        </div>
      </PageContainer>
    </section>
  );
}