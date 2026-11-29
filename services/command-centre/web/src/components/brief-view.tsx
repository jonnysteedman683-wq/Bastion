import { BookOpen, TriangleAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { briefAgeLabel, briefIsStale, type BriefResponse } from "@/lib/brief";
import { cn } from "@/lib/utils";

export function BriefView({ data, error, now }: { data: BriefResponse | null; error: string | null; now: Date }) {
  if (error) {
    return (
      <div role="alert" className="flex items-center gap-2 rounded-md border border-destructive/40 p-3 text-sm text-destructive">
        <TriangleAlert className="size-4" aria-hidden /> Can't load the brief: {error}
      </div>
    );
  }
  if (!data) return <Skeleton className="h-96 w-full" />;
  if (!data.available) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><BookOpen className="size-4" aria-hidden /> Brief</CardTitle>
          <CardDescription>No brief is configured yet.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Add a <code>brief.json</code> beside the service, or set <code>BRIEF_CONFIG</code> to its path.
        </CardContent>
      </Card>
    );
  }

  const stale = briefIsStale(data.generated_at, now);
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex flex-wrap items-center gap-2">
            <BookOpen className="size-4" aria-hidden /> Today's brief
            <Badge variant={stale ? "destructive" : "outline"} className="ml-auto gap-1.5">
              <span className={cn("size-2 rounded-full", stale ? "bg-destructive" : "bg-ok")} aria-hidden />
              {briefAgeLabel(data.generated_at, now)}
            </Badge>
          </CardTitle>
          <CardDescription>
            {data.generated_at
              ? `Generated ${new Date(data.generated_at).toLocaleString()}. Every item names its source.`
              : "Every item names its source."}
          </CardDescription>
        </CardHeader>
        {data.summary && <CardContent className="text-sm text-muted-foreground">{data.summary}</CardContent>}
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Needs attention</CardTitle>
            <CardDescription>The open items worth your time first.</CardDescription>
          </CardHeader>
          <CardContent>
            {data.items.length ? (
              <ol className="space-y-3 text-sm">
                {data.items.map((item, index) => (
                  <li key={`${item.title}-${index}`} className="rounded-md border bg-muted/30 p-3">
                    <div className="flex items-start gap-3">
                      <span className="font-mono text-xs text-muted-foreground tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <div className="font-medium">{item.title}</div>
                        {item.detail && <div className="mt-1 text-muted-foreground">{item.detail}</div>}
                        <div className="mt-2 font-mono text-[10px] uppercase tracking-wide text-muted-foreground">{item.source}</div>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-sm text-muted-foreground">No items in the brief.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Unchecked next steps</CardTitle>
            <CardDescription>What the brief says is still open.</CardDescription>
          </CardHeader>
          <CardContent>
            {data.next_steps.length ? (
              <ul className="space-y-2 text-sm">
                {data.next_steps.map((step, index) => (
                  <li key={`${step}-${index}`} className="rounded-md border p-2">{step}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">No next steps recorded.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
