import { fetchLatestGames } from "./lib/api";

export default async function Hero() {
  const responseData = await fetchLatestGames();
  let content;

  if (!responseData.ok) {
    content = <>
      <p className="text-red-500 text-center">Failed to load latest games: {responseData.statusText}.</p>
      <p className="text-red-500 text-center">Please try again later.</p>
    </>
  } else {
    const response = await responseData.json();
    response.length = 3;
    console.log(response);

    content = response.map((game: any, i: number) => (
      <div className="duration-700 ease-in-out" data-carousel-item key={i}>
        <img src={game.thumbnail} className="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt={game.title} />
      </div>
    ));
  }

  return (
    <div id="default-carousel" className="relative w-full" data-carousel="slide">
      {/* Carousel wrapper */}
      <div className="relative h-56 overflow-hidden rounded-base md:h-96">
        {content}
      </div>
    </div>
  );
}