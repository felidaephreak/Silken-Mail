import { CTA } from "@/src/components/buttons/cta";
import { Banner } from "@/src/components/banner/banner";
import { TextInput } from "@/src/components/input/textInput";
import { ImageRender } from "@/src/components/images/images";
import { Card } from "@/src/components/cards/card";
import { DiscoverCard } from "@/src/components/cards/discoverCard";
import { ProfileCard } from "@/src/components/cards/profileCard";
export default function StyleGuide() {
  // List all compoennts on site
  return (
    <div>
            <CTA href="/" size="sm">Home</CTA>
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black gap-y-4">

        <h2>Buttons</h2>
        <CTA href="testing" size="sm">Small button</CTA>
        <CTA href="testing" size="md">Medium button</CTA>
        <CTA href="testing" size="lg">Large button</CTA>
    </div>
    <h2>Banner</h2>
    <Banner />
    <div>
      <h2>Text Input</h2>
      <TextInput placeholder="test" label="test" inputKey="test"/>
      <div>
        <h2>Image</h2>
        <ImageRender className=""
        />
        <div>
          <h2>Card</h2>
          <DiscoverCard title="Toast" description="brown." imageUrl="/illustration2.png" size="sm"/>
                    <DiscoverCard title="Toast" description="brown." imageUrl="/illustration2.png" size="md"/>
          <DiscoverCard title="Toast" description="brown." imageUrl="/illustration2.png" size="lg"/>
          <div> 
            <h2> Profile Card</h2>
            <ProfileCard imageUrl="/illustration2.png" size="sm" email="test@example.com" uuid="123456789" />
            <ProfileCard imageUrl="/illustration2.png" size="md" email="test@example.com" uuid="123456789" />
            <ProfileCard imageUrl="/illustration2.png" size="lg" email="test@example.com" uuid="123456789" />
            <h2>No Image</h2>
            <ProfileCard size="lg" email="test@example.com" uuid="123456789" />
          </div>

        </div>
      </div>
    </div>
    </div>
  );
}