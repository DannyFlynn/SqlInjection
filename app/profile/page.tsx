"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const [username, setUsername] = useState("");
  

  const router = useRouter();
 
   useEffect(() => {



      async function checkSession() {

      const res = await fetch("/api/auth/check");

      if (!res.ok) {
        router.push("/");
      }

    }

    checkSession();


    try {
      const stored = localStorage.getItem("loggedUsername");
      if (stored) {
        setUsername(stored);
        
        return;
      }
    } catch (e) {
      // ignore
    }

   
  }, [router]);

 
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-3xl px-6 py-12">
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-10 shadow-2xl">
          <h1 className="text-3xl font-semibold text-white">Profile</h1>
          {username ? (
            <p className="mt-4 text-slate-300">
              Logged in as <span className="font-medium text-white">{username}</span>
            </p>
          ) : (
            <p className="mt-4 text-slate-400">No user information provided.</p>
          )}
        </div>
      </div>
    </main>
  );
}
