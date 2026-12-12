import { CTA } from "@/src/components/buttons/cta";
import { TextInput } from "@/src/components/input/textInput";
import { Button } from "@/src/components/buttons/button";
import { MouseEvent } from "react";

export default function Login() {

    const handleButtonClick = (event: MouseEvent<HTMLButtonElement>) => {
        console.log("Clicked")
        event.preventDefault();

        // Grab all form inputs cleanly via FormData
        const form = event.currentTarget.form;
        console.log(form)
        if (form) {
            const formData = new FormData(form);

            const email = formData.get('emailInput');
            const password = formData.get('passwordInput')

            console.log('Submitted:', email, password);
        }
    };

    // About page
    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans">
            <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white sm:items-start">
                <div>
                    Silken login page. Not coded yet.
                    <CTA href="/" size="sm">Home</CTA>
                </div>
                <div>
                    <form>
                        <TextInput inputKey="emailInput" placeholder="Email" label="Please enter your email" />
                        <div>
                            <TextInput inputKey="passwordInput" placeholder="Password" label="Please enter your password" />
                        </div>
                        <Button variant="primary" size="md" onClick={handleButtonClick}>Login</Button>
                    </form>
                </div>
            </main>
        </div>
    );
}