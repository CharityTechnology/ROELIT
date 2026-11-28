import { Section } from "@/components/layout/section";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export default function HomePage() {
  return (
    <main>
      <Section>
        <h1 className="text-3xl font-bold">Project Name</h1>
        <p className="mt-2 text-gray-600">Boilerplate is running.</p>
        <ThemeToggle />
      </Section>
    </main>
  );
}
