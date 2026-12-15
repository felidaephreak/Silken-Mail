import { CTA } from "@/src/components/buttons/cta";
import { deleteCookie } from "@/src/helpers/cookies";
import { ProfileCard } from "@/src/components/cards/profileCard";
import router from "next/router";
import { useUserManager } from "@/src/hooky/userManager";

export function logout(){
    deleteCookie("silkenValidLogin");
    router.push("/")
}
export default function Dashboard() {
    // Typed state that uses the shared response type from common 
    // Don't load anything if there is no token

    const { userData, loading } = useUserManager(
        "/api/user/auth-userdetails",
    );

    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans">
            <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white sm:items-start">
                <div>
                    {loading || !userData ? <div>Loading...</div> :
                        <div>
                            You should be logged in as userID:{JSON.stringify(userData.userID)}
                            <CTA href="/" size="sm">Home</CTA>
                            <ProfileCard email={userData?.email || ""} size="sm" uuid={userData?.userID || ""} />
                        </div>}
                </div>
                <div>
                    <h2> HELLO THERE. This page is for YOUR eyes only. </h2>
                    <button className="bg-blue-400 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded" onClick={logout}>
                        Logout
                    </button>
                    <h2>
                        Congratulations on making it to the dashboard. You're here and ready to explore what we have on offer. MORE TO COME SOON.
                        </h2>
                </div>
            </main>
        </div>
    );
}
