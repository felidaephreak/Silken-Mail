import { CTA } from "../buttons/cta";
import { Card, CardSize } from "./card";

export function Discovercard({ title, description, imageUrl, size }: { title: string; description: string; imageUrl: string; size: CardSize }) {
    return (
        <Card imageUrl={imageUrl} size={size}> CLICK HERE FOR HOT DADDIES!!!1!!! NOT CLICKBAIT!!!! <CTA href="https://example.com"> click here, old sport </CTA></Card>
    );
}