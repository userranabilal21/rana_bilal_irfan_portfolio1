export default function Loading() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center gap-5">
      <span className="relative flex size-12 items-center justify-center">
        <span className="absolute inset-0 animate-spin rounded-full border border-white/10 border-t-lime [animation-duration:1.6s]" />
        <span className="size-1.5 rounded-full bg-lime" />
      </span>
      <span className="text-[10px] tracking-[0.3em] text-ash uppercase">
        Loading
      </span>
    </div>
  );
}
