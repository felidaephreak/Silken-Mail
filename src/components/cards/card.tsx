export type CardSize = 'sm' | 'md' | 'lg';

export function Card({ imageUrl, size, children }: { imageUrl: string; size: CardSize; children?: React.ReactNode }) {
    return (
        <div className={`bg-white rounded-lg shadow-md p-4 ${size === 'sm' ? 'w-48' : size === 'md' ? 'w-64' : 'w-80'}`}>
            <img src={imageUrl} alt="Card" className="w-full h-48 object-cover rounded-t-lg" />
            {children}
        </div>
    );
}