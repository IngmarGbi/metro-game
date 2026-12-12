"use client";

import { useState } from "react";
import Link from "next/link";
import GeoGameLoader from "@/components/GeoGameLoader";
import { generateDuelCode, normalizeDuelCode } from "@/lib/duel";

export default function DuelLobby({ initialCode }: { initialCode?: string }) {
  const [code, setCode] = useState<string | null>(initialCode ? normalizeDuelCode(initialCode) : null);
  const [joinInput, setJoinInput] = useState("");
  const [copied, setCopied] = useState(false);

  const shareUrl = code && typeof window !== "undefined" ? `${window.location.origin}/duel?code=${code}` : "";

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard API unavailable (e.g. insecure context) — the code is
      // already shown on screen for manual copy, nothing else to do.
    }
  };

  if (!code) {
    return (
      <div className="flex flex-col items-center gap-8 text-center max-w-sm mx-auto">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-bold">Mode Duel</h2>
          <p className="text-slate-400 text-sm">
            Toi et un ami placez les 5 mêmes stations sur la carte réelle, chacun de votre côté, puis vous comparez vos scores.
          </p>
        </div>

        <button
          onClick={() => setCode(generateDuelCode())}
          className="w-full px-6 py-3 rounded-full bg-orange-500 hover:bg-orange-400 font-semibold"
        >
          Démarrer un duel
        </button>

        <div className="flex items-center gap-3 w-full text-slate-600 text-xs">
          <div className="h-px flex-1 bg-slate-800" />
          ou
          <div className="h-px flex-1 bg-slate-800" />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (joinInput.trim()) setCode(normalizeDuelCode(joinInput));
          }}
          className="flex flex-col gap-3 w-full"
        >
          <input
            value={joinInput}
            onChange={(e) => setJoinInput(e.target.value)}
            placeholder="Code reçu d'un ami"
            className="w-full px-4 py-3 rounded-full bg-slate-900 border border-slate-800 text-center tracking-widest uppercase placeholder:normal-case placeholder:tracking-normal focus:outline-none focus:border-orange-400"
            maxLength={8}
          />
          <button
            type="submit"
            disabled={!joinInput.trim()}
            className="w-full px-6 py-3 rounded-full bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 font-semibold"
          >
            Rejoindre ce duel
          </button>
        </form>

        <Link href="/" className="text-slate-500 hover:text-slate-300 text-sm">
          ← Accueil
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex flex-col items-center gap-2 bg-slate-900 border border-slate-800 rounded-2xl p-4">
        <p className="text-sm text-slate-400">
          Code du duel : <span className="font-bold text-orange-400 tracking-widest">{code}</span>
        </p>
        <div className="flex gap-2">
          <button
            onClick={copyLink}
            className="px-4 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-sm font-semibold"
          >
            {copied ? "Lien copié !" : "Copier le lien à partager"}
          </button>
          <button
            onClick={() => setCode(null)}
            className="px-4 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-sm font-semibold"
          >
            Nouveau duel
          </button>
        </div>
        <p className="text-xs text-slate-500">
          Un ami qui ouvre ce lien (ou entre ce code) jouera exactement les 5 mêmes stations.
        </p>
      </div>

      <GeoGameLoader seed={code} key={code} />
    </div>
  );
}
