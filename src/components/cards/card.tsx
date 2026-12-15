import { CardType } from "@/src/types/common";

export function Card({ imageUrl, size, children, className }: CardType) {
    return (
        <div className={`rounded-lg shadow-md p-4 ${size === 'sm' ? 'w-48' : size === 'md' ? 'w-64' : 'w-80'} ${className || ''}`}>
            {imageUrl ? <img src={imageUrl} alt="Card" className="w-full h-48 object-cover rounded-t-lg" /> : <div className="w-full h-48 rounded-t-lg"></div>}
            {children}
        </div>
    );
}