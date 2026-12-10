import { CTA } from "../buttons/cta";
import { Card, CardSize } from "./card";

export function DiscoverCard({ title, description, imageUrl, size, className, height }: { title: string; description: string; imageUrl: string; size: CardSize; className?: string; height?: string }) {
    return (
        <div>
            <Card imageUrl={imageUrl} size={size} className={className} height={height}>
                <h1>{title}</h1>
                <p>{description}</p>
                <CTA href="https://www.youtube.com/watch?v=0GnA8VYOfko"> click here!! </CTA>
            </Card>
        </div>
    );
}