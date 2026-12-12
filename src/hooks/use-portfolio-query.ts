import { useQuery } from "@tanstack/react-query";
import { fetchPortfolio } from "@/lib/api";

export const portfolioQueryKey = ["portfolio"] as const;

export function usePortfolioQuery() {
  return useQuery({
    queryKey: portfolioQueryKey,
    queryFn: fetchPortfolio,
    staleTime: 1000 * 60 * 5,
    retry: 2,
  });
}