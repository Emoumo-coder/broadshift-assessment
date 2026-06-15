import { KeyRound } from "lucide-react";

import { Card } from "../ui/card";

export function EnvironmentNotice() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f7f9fc] p-5">
      <Card className="w-full max-w-xl p-8 sm:p-10">
        <div className="grid size-14 place-items-center rounded-2xl bg-blue-50 text-blue-700">
          <KeyRound aria-hidden="true" className="size-7" />
        </div>
        <h1 className="mt-6 text-2xl font-extrabold tracking-tight text-slate-950">
          Add your TMDB key to explore movies
        </h1>
        <p className="mt-3 leading-7 text-slate-600">
          Create a <code className="font-semibold text-slate-800">.env</code>{" "}
          file in the project root, add your key, then restart the app.
        </p>
        <pre className="mt-5 overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm text-slate-100">
          <code>VITE_TMDB_API_KEY=your_key_here</code>
        </pre>
        <p className="mt-5 text-sm text-slate-500">
          You can request a key from{" "}
          <a
            href="https://www.themoviedb.org/settings/api"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-blue-700 hover:text-blue-800"
          >
            TMDB account settings
          </a>
          .
        </p>
      </Card>
    </main>
  );
}
