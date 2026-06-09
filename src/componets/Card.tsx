import { cn } from "@/src/lib/utils";

export default function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn(
      "bg-gray-100/8 bg-clip-padding backdrop-filter backdrop-blur-lg rounded-3xl shadow-xl border border-t-3 border-gray-100/20",
      className)}>
      {children}
    </div>
  );
}