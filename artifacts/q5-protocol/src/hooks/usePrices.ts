import { useEffect, useState } from "react";

export type PriceMap = Record<string, number>;

const COINGECKO_IDS = [
  "ethereum",
  "binancecoin",
  "matic-network",
  "avalanche-2",
  "arbitrum",
].join(",");

const STABLE_PRICES: PriceMap = {
  "usd-coin": 1,
  tether: 1,
  "binance-usd": 1,
};

export function usePrices() {
  const [prices, setPrices] = useState<PriceMap>({ ...STABLE_PRICES });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchPrices = async () => {
    try {
      const res = await fetch(
        `https://api.coingecko.com/api/v3/simple/price?ids=${COINGECKO_IDS}&vs_currencies=usd`
      );
      if (!res.ok) throw new Error("bad response");
      const data = await res.json();
      const map: PriceMap = { ...STABLE_PRICES };
      for (const [id, val] of Object.entries(data)) {
        map[id] = (val as { usd: number }).usd;
      }
      setPrices(map);
      setError(false);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrices();
    const iv = setInterval(fetchPrices, 60_000);
    return () => clearInterval(iv);
  }, []);

  return { prices, loading, error };
}

export function getPriceForToken(coingeckoId: string, prices: PriceMap): number {
  if (!coingeckoId) return 0;
  return prices[coingeckoId] ?? 0;
}
