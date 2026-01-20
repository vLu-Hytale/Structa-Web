export default function LoadingOverlay({ show }: { show: boolean }) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-9999 flex items-center justify-center">
      {/* backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      {/* modal */}
      <div className="relative bg-[--color-surface] border border-[--color-border] rounded-xl px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-[--color-border] border-t-transparent" />
          <span className="text-[--color-text]">Loading…</span>
        </div>
      </div>
    </div>
  );
}
