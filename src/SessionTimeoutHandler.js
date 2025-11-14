// import React, { useEffect, useRef } from "react";
// import useAuth from "utils/hooks/useAuth";
// import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant';
// import CryptoJS from 'crypto-js';

// const SessionTimeoutHandler = ({ children }) => {
//     const { signOut } = useAuth();
//     const timeoutRef = useRef(null);

//     // 🔥 Set to 30 seconds for testing
//     // const INACTIVITY_LIMIT = 15 * 1000; // 30 seconds in ms
//     const INACTIVITY_LIMIT = 10 * 60 * 1000; // 10 minutes in ms
//     const resetTimer = () => {
//         const s_data = localStorage.getItem('admin');
//         const parsed_data = s_data ? JSON.parse(JSON.parse(s_data)?.auth)?.user : '';
//         const decrypted_data = parsed_data ? JSON.parse(CryptoJS.AES.decrypt(parsed_data, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : "";
//         const db_name = decrypted_data ? decrypted_data?.db_name : "";

//         if (timeoutRef.current) clearTimeout(timeoutRef.current);

//         timeoutRef.current = setTimeout(() => {
//             // Clear session
//             signOut(db_name, decrypted_data?.login_session_id);
//         }, INACTIVITY_LIMIT);
//     };

//     useEffect(() => {
//         // Events to track
//         const events = ["mousemove", "mousedown", "click", "scroll", "keypress", "touchstart"];

//         events.forEach((event) => {
//             window.addEventListener(event, resetTimer);
//         });

//         // Initialize timer
//         resetTimer();

//         // Cleanup
//         return () => {
//             if (timeoutRef.current) clearTimeout(timeoutRef.current);
//             events.forEach((event) => {
//                 window.removeEventListener(event, resetTimer);
//             });
//         };
//     }, []);

//     return <>{children}</>;
// };

// export default SessionTimeoutHandler;



import React, { useEffect, useRef } from "react";
import useAuth from "utils/hooks/useAuth";
import { SCHOOL_DATA_ENCRYPTION_KEY } from 'constants/app.constant';
import CryptoJS from 'crypto-js';

const SessionTimeoutHandler = ({ children }) => {
    const { signOut } = useAuth();
    const timeoutRef = useRef(null);

    const INACTIVITY_LIMIT = 10 * 60 * 1000; // 10 minutes
    // const INACTIVITY_LIMIT = 50 * 1000; // 10 minutes

    const resetTimer = () => {
        const s_data = localStorage.getItem('admin');
        const parsed_data = s_data ? JSON.parse(JSON.parse(s_data)?.auth)?.user : '';
        const decrypted_data = parsed_data ? JSON.parse(CryptoJS.AES.decrypt(parsed_data, SCHOOL_DATA_ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8)) : "";
        const db_name = decrypted_data ? decrypted_data?.db_name : "";

        if (timeoutRef.current) clearTimeout(timeoutRef.current);

        timeoutRef.current = setTimeout(() => {
            // 🔥 Trigger logout (this also clears localStorage)
            signOut(db_name, decrypted_data?.login_session_id);
        }, INACTIVITY_LIMIT);
    };

    useEffect(() => {
        // Track user activity
        const events = ["mousemove", "mousedown", "click", "scroll", "keypress", "touchstart"];
        events.forEach((event) => {
            window.addEventListener(event, resetTimer);
        });

        // Listen to localStorage changes across tabs
        const handleStorageChange = (e) => {
            if (e.key === "logout") {
                // Another tab cleared the session → logout here too
                signOut("", "");
            }
        };
        window.addEventListener("storage", handleStorageChange);

        // Start timer initially
        resetTimer();

        // Cleanup
        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            events.forEach((event) => window.removeEventListener(event, resetTimer));
            window.removeEventListener("storage", handleStorageChange);
        };
    }, []);

    return <>{children}</>;
};

export default SessionTimeoutHandler;
