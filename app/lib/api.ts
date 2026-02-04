"use server"

export async function fetchLatestGames() {
  const data = await fetch(`${process.env.API_BASE_URL}/games?sort-by=release-date`);
  return data;
}