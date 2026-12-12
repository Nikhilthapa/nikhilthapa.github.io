import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getPortfolioApiBase } from "@/lib/api";

export function PortfolioLoading() {
  return (
    <div className="min-h-screen bg-background px-6 py-24 max-w-6xl mx-auto space-y-8">
      <Skeleton className="h-12 w-2/3 mx-auto" />
      <Skeleton className="h-6 w-1/2 mx-auto" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="h-40 w-full" />
        ))}
      </div>
    </div>
  );
}

export function PortfolioError({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="max-w-md text-center space-y-4">
        <h1 className="text-xl font-semibold">Could not load portfolio</h1>
        <p className="text-sm text-muted-foreground">{message}</p>
        <p className="text-xs text-muted-foreground font-mono">
          API: {getPortfolioApiBase()}/api/portfolio
        </p>
        <Button onClick={onRetry}>Retry</Button>
      </div>
    </div>
  );
}