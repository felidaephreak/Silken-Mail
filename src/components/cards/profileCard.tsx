import { CTA } from "../buttons/cta";
import { Card } from "./card";
import { ProfileCardType } from "@/src/types/common";

export function ProfileCard({ imageUrl, size, className, email, uuid }: ProfileCardType){
    return (
        <div>
            <Card imageUrl={imageUrl} size={size} className={className}>
                <h1>{email}</h1>
                <p>{uuid}</p>
            </Card>
        </div>
    );
}
