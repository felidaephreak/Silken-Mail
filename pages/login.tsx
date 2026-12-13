import { CTA } from "@/src/components/buttons/cta";
import { TextInput } from "@/src/components/input/textInput";
import { Button } from "@/src/components/buttons/button";
import { LoginResponse } from "@/app/api/user/login/route";
import { setCookie } from "@/src/helpers/cookies";

export type PayloadType = {
    email?: string,
    password?: string
}

export default function Login() {

    const handleSubmit = async (formData: FormData) => {
        const email = formData.get('emailInput');
        const password = formData.get('passwordInput');

        console.log('Submitted:', email, password);

        // Format email and password into typed object that can be sent to the API.
        const payload: PayloadType = { "email": email?.toString(), "password": password?.toString() }
        const url = 'api/user/login'

        // Function to send the login request to the API
        const sendLoginRequest = async (url: string, payload: PayloadType) => {
            const res = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            return res.json();
        };

        // Send the request and wait for login pass
        const response: LoginResponse = await sendLoginRequest(url, payload)
        console.log("Login was: ", response.successfulLogin)
        console.log("Login cookie: ", response.validSessionCookie)
        console.log("Login userID: ", response.userID)

        // Set login into cookies and navigate to dashboard
        setCookie("silkenValidLogin", response.validSessionCookie)

    };

    // About page
    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans">
            <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white sm:items-start">
                <div>
                    Silken login page. Not coded yet.
                    <div>
                        <CTA href="/" size="sm">Home</CTA>
                    </div>
                </div>
                <div>
                    <form action={handleSubmit}>
                        <TextInput inputKey="emailInput" placeholder="Email" label="Please enter your email" />
                        <div>
                            <TextInput inputKey="passwordInput" placeholder="Password" label="Please enter your password" />
                        </div>
                        <Button variant="primary" size="md" type="submit">Login</Button>
                    </form>
                </div>
            </main>
        </div>
    );
}