import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY_PREFIX = "@grocery_recent_searches_";
const MAX_RECENT_SEARCHES = 10;

const getKey = (userId: string) => `${STORAGE_KEY_PREFIX}${userId || "guest"}`;

export async function getRecentSearches(userId: string): Promise<string[]> {
  try {
    const stored = await AsyncStorage.getItem(getKey(userId));
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

/** Puts the search first and returns the new list. */
export async function addRecentSearch(userId: string, search: string) {
  const saved = await getRecentSearches(userId);
  const others = saved.filter((item) => item.toLowerCase() !== search.toLowerCase());
  const updated = [search, ...others].slice(0, MAX_RECENT_SEARCHES);
  await AsyncStorage.setItem(getKey(userId), JSON.stringify(updated));
  return updated;
}

export async function clearRecentSearches(userId: string) {
  await AsyncStorage.removeItem(getKey(userId));
}
