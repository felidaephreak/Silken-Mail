import { CTA } from "@/src/components/buttons/cta";
import { UserData } from "@/src/types/common";
import { getCookie } from "@/src/helpers/cookies";
import { useEffect, useState } from "react";
import { ProfileCard } from "@/src/components/cards/profileCard";

export default function Dashboard() {
    // Typed state that uses the shared response type from common 
    const [userData, setUserData] = useState<UserData>();

    useEffect(() => {
        const token = getCookie("silkenValidLogin");

        if (!token) return;

        const sendLoginRequest = async () => {
            // Note the leading slash '/' so it resolves from the root domain
            const res = await fetch('/api/user/auth-userdetails', {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });
            const data = await res.json();
            setUserData(data);
        };

        sendLoginRequest();
    }, []);

    console.log(userData)
    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans">
            <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white sm:items-start">
                <div>
                    You should be logged in as userID:{JSON.stringify(userData)}
                    <CTA href="/" size="sm">Home</CTA>
                    <ProfileCard email={userData?.email || ""} size="sm" uuid={userData?.userID || ""}/> 
                </div>
            </main>
        </div>
    );
}
