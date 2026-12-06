import { CTA } from "@/src/components/buttons/cta";

export function Banner() {
    console.log("Example to show that the console in fact logs.")
    const title = "EYYYY IM A BANNER";
  // Home page
return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <h1 className="text-2xl font-bold">{title}</h1>
    </div>
);
}