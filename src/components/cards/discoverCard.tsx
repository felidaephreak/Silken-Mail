import { DiscoverCardType } from "@/src/types/common";
import { CTA } from "../buttons/cta";
import { Card } from "./card";

export function DiscoverCard({ title, description, imageUrl, size, className }: DiscoverCardType){
    return (
        <div>
            <Card imageUrl={imageUrl} size={size} className={className}>
                <h1>{title}</h1>
                <p>{description}</p>
                <CTA href="https://www.youtube.com/watch?v=0GnA8VYOfko"> click here!! </CTA>
            </Card>
        </div>
    );
}