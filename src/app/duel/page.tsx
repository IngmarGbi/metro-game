import Link from "next/link";
import DuelLobby from "@/components/DuelLobby";

export const metadata = {
  title: "Duel — Métro Mania",
};

export default async function DuelPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const { code } = await searchParams;

  return (
    <main className="flex-1 flex flex-col items-center gap-4 px-4 py-6 max-w-4xl mx-auto w-full">
      <div className="w-full flex items-center justify-between">
        <Link href="/" className="text-slate-400 hover:text-slate-200 text-sm">
          ← Accueil
        </Link>
        <span className="text-sm text-slate-500">Mode Duel</span>
      </div>
      <DuelLobby initialCode={code} />
    </main>
  );
}
