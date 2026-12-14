import { CTA } from "@/src/components/buttons/cta";
import { TextInput } from "@/src/components/input/textInput";
import { Button } from "@/src/components/buttons/button";
import { setCookie } from "@/src/helpers/cookies";
import { EmailPassPayloadType, LoginResponse } from "@/src/types/common";
import { useRouter } from 'next/navigation';
import router from "next/router";

export default function CreateUser() {

    const handleSubmit = async (formData: FormData) => {
        const email = formData.get('createEmailInput');
        const password = formData.get('createPasswordInput');

        console.log('Submitted:', email, password);

        // Format email and password into typed object that can be sent to the API.
        const payload: EmailPassPayloadType = { "email": email?.toString(), "password": password?.toString() }
        const url = 'api/user/createuser'

        // Function to send the create user request to the API
        const sendCreateUserRequest = async (url: string, payload: EmailPassPayloadType) => {
            const res = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            return res.json();
        };

        // Send the request and wait for create user response
        const response: LoginResponse = await sendCreateUserRequest(url, payload)
        
          // Set login into cookies and navigate to dashboard
        if (response.successfulLogin && response.validSessionCookie) {
            setCookie("silkenValidLogin", response.validSessionCookie)
            // Cookie will be read on the page to determine the user
            router.push('/dashboard');
        }
    };

    // About page
    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans">
            <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white sm:items-start">
                <div>
                    Silken create user page. Not coded yet.
                    <div>
                        <CTA href="/" size="sm">Home</CTA>
                    </div>
                </div>
                <div>
                    <form action={handleSubmit}>
                        <TextInput inputKey="createEmailInput" placeholder="Email" label="Please enter your email" />
                        <div>
                            <TextInput inputKey="createPasswordInput" placeholder="Password" label="Please enter your password" />
                        </div>
                        <Button variant="primary" size="md" type="submit">Create Account</Button>
                    </form>
                </div>
            </main>
        </div>
    );
}