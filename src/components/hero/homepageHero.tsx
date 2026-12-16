import { CTA } from "../buttons/cta";
import { DiscoverCard } from "../cards/discoverCard";
import { ImageRender } from "../images/images";

export function HomepageHero() {
    // images component
    return (
        <div className="relative text-center">
            <ImageRender className="bg-red-500 w-full h-[80dvh] rounded-sm"></ImageRender>
            <div className="w-full absolute top-0 left-0 text-center mt-50">
                <h1 className="text-9xl font-bold text-center text-black font-edu">
                    Silken Mail
                </h1>
                <div>
                <p className="text-2xl font-edu font-bold text-black">
                        Got mail? We'll deliver rain or shine!
                </p>
                </div>
                <div className="flex flex-col items-center justify-center gap-4 mt-4">
                    <DiscoverCard title="Find out THE HIDDEN SENSUAL SENSATIONS A REAL MAIL MAN CAN PROVIDE"
                        imageUrl="envelope.png"
                        size="md"
                        className="bg-blue-500"
                    >
                        
                        
                        </DiscoverCard>
                </div>
            </div>
        </div>
    )
}