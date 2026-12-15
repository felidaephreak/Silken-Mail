import { CTA } from "../buttons/cta";
import { Card, CardSize } from "./card";

export function ProfileCard({ imageUrl, size, className, email, uuid }: {  imageUrl: string; size: CardSize; className?: string; email: string; uuid: string }){
    return (
        <div>
            <Card imageUrl={imageUrl} size={size} className={className}>
                <h1>{email}</h1>
                <p>{uuid}</p>
            </Card>
        </div>
    );
}
