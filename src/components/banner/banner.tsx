import { CTA } from "@/src/components/buttons/cta";

export function Banner({title, className}: {title?: string, className?: string}) {
    console.log("Example to show that the console in fact logs.")
  // Home page
return (
    <div className={`flex items-center justify-center font-sans gap-5 py-5 rounded-sm ${className}`}>
        <h1 className="text-2xl font-bold text-black">{title}</h1>
        <CTA href="/get-started"><span className="text-black">Get Started</span></CTA> 
    </div>
);
}