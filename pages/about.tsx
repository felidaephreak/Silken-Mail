import { CTA } from "@/src/components/buttons/cta";

export default function About() {
  // About page
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white sm:items-start">
          <div>
            Silken Mail service about page. TBA information about the lore and other fun things. 
            <CTA href="/" size="sm">Home</CTA>
          </div>
      </main>
    </div>
  );
}
