import { cn } from "@/lib/utils";

/** A desktop screenshot inside a minimal browser window. */
export const BrowserFrame = ({ src, url, className }: { src: string; url?: string; className?: string }) => (
  <div className={cn("overflow-hidden rounded-xl border border-black/10 bg-white shadow-2xl shadow-black/15", className)}>
    <div className="flex items-center gap-3 border-b border-black/10 bg-[#F4F4F1] px-3 py-2">
      <div className="flex gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
      </div>
      {url && (
        <span className="flex-1 truncate rounded-md bg-white px-2.5 py-0.5 text-center text-[10px] font-medium text-black/50">
          {url}
        </span>
      )}
    </div>
    <img src={src} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
  </div>
);
