import { CTA } from "../buttons/cta";

export function NavigationBar({ className, title }: { className?: string, title?: string }) {

    return (
        <div className={`flex font-sans gap-5 py-5 rounded-sm justify-between  ${className}`}>
            <h1 className="text-2xl font-bold text-black">{title}</h1>
            <div className="flex justify-end gap-5">
                <CTA href="/createuser"><span className="text-black">Create Account</span></CTA>
                <CTA href="/login"><span className="text-black">Login</span></CTA>
                <CTA href="/about"><span className="text-black">About</span></CTA>
                </div>
            </div>
            );
}