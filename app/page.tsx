import Hero from "./hero";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center font-sans">
      <div className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 sm:items-start">
        <Hero />
      </div>
    </main>
  );
}