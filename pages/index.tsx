import { Banner } from "@/src/components/banner/banner";
import { CTA } from "@/src/components/buttons/cta";
import { HomepageHero } from "@/src/components/hero/homepageHero";
import { NavigationBar } from "@/src/components/navigationbar/navigationBar";
import Image from "next/image";

export default function Home() {
  // Home page
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans">
      <main className="w-full px-10">
        <Banner title="Welcome to Silken Mail" className="bg-blue-300" />
        <NavigationBar title="TBA BUT SILKEN MAIL" />
        <HomepageHero/>
          <div>
            Silken Mail service home page
          </div>
          <div className="flex gap-5">
            <CTA href={"/about"}>Go to about</CTA>
            <CTA href="styleguide">Go to styleguide</CTA>
            <CTA href="dashboard"> Go to Dashboard</CTA>
          </div>
      </main>
    </div>
  );
}
