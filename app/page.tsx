"use client";

import axios from "axios";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

const featuredPosts = [
  {
    title: "Preventing SQL Injection in 2026",
    description: "Modern apps still need parameterized queries and strong input handling.",
  },
  {
    title: "Designing clean signup forms",
    description: "A polished form improves trust and reduces friction.",
  },
  {
    title: "Why secure APIs matter",
    description: "A web page is only as safe as the backend it calls.",
  },
];

export default function Home() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [rePassword, setRePassword] = useState("");
  const router = useRouter();
  const [status, setStatus] = useState("");
  const [apiMessage, setApiMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("Thanks! Your request has been received.");
    setUsername("");
    setPassword("");
    setRePassword("");
  }

  async function sendGetRequest() {
    try {
      const response = await axios.get("/api/signup");
      setApiMessage(response.data?.message || "GET request completed.");
    } catch (error) {
      setApiMessage("GET request failed.");
      console.error(error);
    }
  }

  async function sendLoginRequest() {
    try {
      const response = await axios.post("/api/login", {
        username,
        password,
      });
      setApiMessage(response.data?.message || "Login request completed.");
      console.log(response.data);
      if (response.status === 200) {
        const returnedUser = response.data?.username || username;
        try {
       
          localStorage.setItem("loggedUsername", returnedUser);
        } catch (e) {
          console.warn("localStorage not available", e);
        }
        router.push(`/profile`);
      }
    } catch (error) {
      setApiMessage("Login request failed.");
      console.error(error);
    }
  }

  async function sendSignupRequest() {
    try {
      const response = await axios.post("/api/signup", {
        username: username,
        password: password,
      });
      setApiMessage(response.data?.message || "Signup request completed.");
    } catch (error) {
      setApiMessage("Signup request failed.");
      console.error(error);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-12">
        <header className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-10 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
          <p className="inline-flex rounded-full bg-indigo-500/15 px-4 py-1 text-sm font-semibold uppercase tracking-[0.35em] text-indigo-200">
            Blog landing page
          </p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Beautiful blog pages with better form UX.
          </h1>
          <p className="mt-4 max-w-2xl leading-8 text-slate-300">
            A clean editorial homepage with a modern signup form, featured article cards, and live API interaction.
          </p>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.8fr_1fr]">
          <section className="space-y-8">
            <div className="grid gap-6 sm:grid-cols-2">
              {featuredPosts.map((post) => (
                <article
                  key={post.title}
                  className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20 transition hover:-translate-y-1 hover:border-indigo-400/30"
                >
                  <h2 className="text-2xl font-semibold text-white">{post.title}</h2>
                  <p className="mt-3 text-slate-400 leading-7">{post.description}</p>
                </article>
              ))}
            </div>

            <section className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/20">
              <h2 className="text-3xl font-semibold text-white">Why this page matters</h2>
              <p className="mt-4 text-slate-300 leading-7">
                This layout is built for readability and focus. It keeps important calls to action visible while preserving a calm editorial style.
              </p>
            </section>
          </section>

          <aside className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/20">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.35em] text-indigo-300">API demo</p>
              <h2 className="text-3xl font-semibold text-white">Live request controls</h2>
              <p className="text-slate-400 leading-7">
                Use the buttons below to call your `/api/signup` route. The form now uses only username and password.
              </p>
            </div>

            <div className="mt-8 space-y-4 rounded-3xl border border-slate-800 bg-slate-950/80 p-6">

              <form onSubmit={handleSubmit} className="space-y-4">
                <label className="block text-sm font-medium text-slate-300">
                  Username
                  <input
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-indigo-400 focus:ring-indigo-400/30"
                    placeholder="john.doe"
                    required
                  />
                </label>

                <label className="block text-sm font-medium text-slate-300">
                  Password
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-indigo-400 focus:ring-indigo-400/30"
                    placeholder="password123"
                    required
                  />
                </label>

                {isSignup && (
                  <label className="block text-sm font-medium text-slate-300">
                    Re-enter password
                    <input
                      type="password"
                      value={rePassword}
                      onChange={(event) => setRePassword(event.target.value)}
                      className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 outline-none focus:border-indigo-400 focus:ring-indigo-400/30"
                      placeholder="re-enter password"
                      required
                    />
                  </label>
                )}

                <div className="grid gap-3 sm:grid-cols-2">
                  {!isSignup ? (
                    <>
                      <button
                        type="button"
                        onClick={sendLoginRequest}
                        className="rounded-3xl bg-indigo-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400"
                      >
                        Send login request
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsSignup(true)}
                        className="self-center justify-self-start text-sm text-indigo-300 underline underline-offset-2 bg-transparent"
                      >
                        Not a member? Sign up
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={sendSignupRequest}
                        className="rounded-3xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400"
                      >
                        Send signup request
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsSignup(false)}
                        className="self-center justify-self-start text-sm text-indigo-300 underline underline-offset-2 bg-transparent"
                      >
                        Already a member? Login
                      </button>
                    </>
                  )}
                </div>
              </form>
            </div>

            <p className="text-sm text-slate-400">
              This form now only uses username and password to match your request.
            </p>

            {apiMessage && (
              <div className="mt-5 rounded-3xl bg-indigo-500/10 px-4 py-3 text-sm text-indigo-200">
                {apiMessage}
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
