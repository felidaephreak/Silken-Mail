import { ImageRender } from "../images/images";

export function HomepageHero() {
    // images component
    return (
        <div className="relative text-center">
            <ImageRender className="bg-red-500 w-full h-[80dvh] rounded-sm"></ImageRender>
            <div className="w-full absolute top-0 left-0 text-center mt-50">
                <h1 className="text-9xl font-bold text-center text-black font-Helvetica">
                    Silken Mail
                </h1>
            </div>
        </div>
    )
}