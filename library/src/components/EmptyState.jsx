import { PackageOpen } from "lucide-react";

export default function EmptyState({ title = "Nothing to see here", description = "Check back later for updates.", icon = <PackageOpen className="w-12 h-12 text-muted-foreground/50 mb-3" />, action }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center min-h-[250px] w-full border-2 border-dashed border-border rounded-2xl bg-secondary/20">
      {icon}
      <h3 className="text-lg font-semibold text-foreground mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground max-w-[250px] mb-4">{description}</p>
      {action && <div>{action}</div>}
    </div>
  );
}
