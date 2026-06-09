"use server"

export async function fetchLatestGames() {
  const data = await fetch(`${process.env.API_BASE_URL}/games?sort-by=release-date`);
  return data;
}

export async function fetchGamesByPlatform(platform: string) {
  const data = await fetch(`${process.env.API_BASE_URL}/games?platform=${platform}`);
  return data;
}

export async function fetchShooterGames() {
  const data = await fetch(`${process.env.API_BASE_URL}/games?category=shooter`);
  return data;
}