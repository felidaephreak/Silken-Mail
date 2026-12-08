import { Card } from "./card";

export function Discovercard({ title, description, imageUrl, size }: { title: string; description: string; imageUrl: string; size: CardSize }) {
    return (
        <Card title={title} description={description} imageUrl={imageUrl} size={size} />
    );
}