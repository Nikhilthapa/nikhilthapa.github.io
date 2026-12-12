import { createContext, useContext, type ReactNode } from "react";
import type { Portfolio } from "@/types/portfolio";

const PortfolioContext = createContext<Portfolio | null>(null);

export function PortfolioProvider({
  portfolio,
  children,
}: {
  portfolio: Portfolio;
  children: ReactNode;
}) {
  return (
    <PortfolioContext.Provider value={portfolio}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): Portfolio {
  const value = useContext(PortfolioContext);
  if (!value) {
    throw new Error("usePortfolio must be used within PortfolioProvider");
  }
  return value;
}