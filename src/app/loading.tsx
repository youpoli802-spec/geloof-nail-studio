export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-beige">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-2 border-gold/30 border-t-gold animate-spin" />
        <p className="font-display text-lg text-charcoal/60 tracking-widest">Завантаження...</p>
      </div>
    </div>
  );
}
