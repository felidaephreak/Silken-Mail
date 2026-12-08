import { CTA } from "../buttons/cta";
import { Card, CardSize } from "./card";

export function DiscoverCard({ title, description, imageUrl, size }: { title: string; description: string; imageUrl: string; size: CardSize }) {
    return (
        <div>
            <Card imageUrl={imageUrl} size={size}> <h1>{title}</h1>
            <p>{description}</p>
                <CTA href="https://www.youtube.com/watch?v=0GnA8VYOfko"> click here!! </CTA></Card>
        </div>
    );
}