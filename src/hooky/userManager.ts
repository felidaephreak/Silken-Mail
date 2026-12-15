import { useState, useEffect } from "react";
import { UserData, UserDataManagerType } from "../types/common";
import { getCookie } from "../helpers/cookies";

export function useUserManager(
    url: string,
): UserDataManagerType {
    const [userData, setUserData] = useState<UserData>();
    const [loading, setLoading] = useState<boolean>();

    useEffect(() => {
        // Call get auth token here as it has to run client side
        const token = getCookie("silkenValidLogin");

        if (!token) return;
        setLoading(true)
        const sendLoginRequest = async () => {
            // Note the leading slash '/' so it resolves from the root domain
            const res = await fetch(url, {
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
        setLoading(false)
    }, [])

    return { userData, loading };
}