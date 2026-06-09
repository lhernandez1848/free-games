import Carousel from "@/src/componets/Carousel";
import { fetchGamesByPlatform, fetchLatestGames, fetchShooterGames } from "@/src/lib/api";
import List from "../componets/List";
import Card from "../componets/Card";
import ScrollGallery from "../componets/ScrollGallery";


export default function Home() {
  return (
    <main className="w-full min-h-full mt-4">
      <div className="min-h-96 flex gap-6">
        <LatestGames />
        <ShooterGames />
      </div>
      <div>
        <PCGames />
      </div>
    </main>
  );
}

async function LatestGames() {
  const responseData = await fetchLatestGames();

  if (!responseData.ok) {
    return <div className="flex flex-col items-center justify-center gap-4">
        <p className="text-red-500 text-center">Failed to load latest games: {responseData.statusText}.</p>
        <p className="text-red-500 text-center">Please try again later.</p>
      </div>
  } else {
    const response = await responseData.json();
    response.length = 3;

    return <Card className="w-3/5"><Carousel data={response} /></Card>;
  }
}

async function ShooterGames() {
  const responseData = await fetchShooterGames();

  if (!responseData.ok) {
    return <div className="flex flex-col items-center justify-center gap-4">
        <p className="text-red-500 text-center">Failed to load shooter games: {responseData.statusText}.</p>
        <p className="text-red-500 text-center">Please try again later.</p>
      </div>
  } else {
    const response = await responseData.json();
    response.length = 5;

    return <Card className="w-2/5"><List data={response} /></Card>;
  }
}

async function PCGames() {
  const responseData = await fetchGamesByPlatform('windows');

  if (!responseData.ok) {
    return <div className="flex flex-col items-center justify-center gap-4">
        <p className="text-red-500 text-center">Failed to load PC games: {responseData.statusText}.</p>
        <p className="text-red-500 text-center">Please try again later.</p>
      </div>
  } else {
    const response = await responseData.json();
    response.length = 10;

    return <ScrollGallery data={response} />;
  }
}