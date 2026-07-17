// export default function HomePage() {
//   return (
//     <main
//       style={{
//         padding: "4rem",
//       }}
//     >
//       <h1 className="heading-display">
//         Sahitya Akademi Digital Experience Platform
//       </h1>

//       <p className="body-text">
//         Enterprise Design System Initialized Successfully.
//       </p>
//     </main>
//   );
// }
import { PageContainer, Section, Stack } from '@/components/layout';

export default function HomePage() {
  return (
    <main id="main-content">
      <PageContainer>
        <Section>
          <Stack>
            <h1>Sahitya Akademi Digital Experience Platform</h1>
            <p>Layout System Initialized Successfully.</p>
          </Stack>
        </Section>
      </PageContainer>
    </main>
  );
}
