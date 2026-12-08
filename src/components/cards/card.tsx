type CardSize = 'sm' | 'md' | 'lg';

export function Card({ title, description, imageUrl, size, children }: { title: string; description: string; imageUrl: string; size: CardSize; children?: React.ReactNode }) {
    return (
        <div className={`bg-white rounded-lg shadow-md p-4 ${size === 'sm' ? 'w-48' : size === 'md' ? 'w-64' : 'w-80'}`}>
            <img src={imageUrl} alt={title} className="w-full h-48 object-cover rounded-t-lg" />
            <h3 className="text-lg font-semibold mt-2">{title}</h3>
            <p className="text-gray-600 mt-1">{description}</p>
        </div>
    );
}