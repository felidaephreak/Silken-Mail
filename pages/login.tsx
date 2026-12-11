import { CTA } from "@/src/components/buttons/cta";
import { TextInput } from "@/src/components/input/textInput";
export default function Login() {
    // About page
    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans">
            <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white sm:items-start">
                <div>
                    Silken login page. Not coded yet.
                    <CTA href="/" size="sm">Home</CTA>
                </div>
                <div>
                <TextInput placeholder="Email" label="Please enter your email"/>
                <div>
                    <TextInput placeholder="Password" label="Please enter your password"/>
                </div>
                
                </div>
            </main>
        </div>
    );
}