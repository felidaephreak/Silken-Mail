import { Banner } from "@/src/components/banner/banner";
import { CTA } from "@/src/components/buttons/cta";
import Image from "next/image";

export default function Home() {
  // Home page
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Banner title="Welcome to Silken Mail" />
          <div>
            Silken Mail service home page
          </div>
          <div className="flex gap-5">
            <CTA href={"/about"}>Go to about</CTA>
            <CTA href="styleguide">Go to styleguide</CTA>
          </div>
      </main>
    </div>
  );
}
