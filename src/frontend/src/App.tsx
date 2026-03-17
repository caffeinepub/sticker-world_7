import { AdBanner } from "@/components/AdBanner";
import { VideoAdOverlay } from "@/components/VideoAdOverlay";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  CATEGORIES,
  CATEGORY_BG,
  CATEGORY_COLORS,
  CATEGORY_EMOJI,
  type Category,
  type Sticker,
  stickers,
} from "@/data/stickers";
import { Check, Copy, Search, Star, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { Toaster, toast } from "sonner";

const STICKER_CARD_VARIANTS = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      delay: i * 0.03,
      type: "spring" as const,
      stiffness: 280,
      damping: 22,
    },
  }),
};

export default function App() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const [selectedSticker, setSelectedSticker] = useState<Sticker | null>(null);
  const [copied, setCopied] = useState(false);

  const filteredStickers = useMemo(() => {
    return stickers.filter((s) => {
      const matchCat =
        activeCategory === "All" || s.category === activeCategory;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.tags.some((t) => t.includes(q));
      return matchCat && matchSearch;
    });
  }, [search, activeCategory]);

  const featuredStickers = useMemo(
    () => stickers.filter((s) => s.isFeatured),
    [],
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: stickers.length };
    for (const cat of CATEGORIES) {
      counts[cat] = stickers.filter((s) => s.category === cat).length;
    }
    return counts;
  }, []);

  const similarStickers = useMemo(() => {
    if (!selectedSticker) return [];
    return stickers
      .filter(
        (s) =>
          s.category === selectedSticker.category &&
          s.id !== selectedSticker.id,
      )
      .slice(0, 6);
  }, [selectedSticker]);

  const handleCopy = async () => {
    if (!selectedSticker) return;
    await navigator.clipboard.writeText(selectedSticker.emoji);
    setCopied(true);
    toast.success(`${selectedSticker.emoji} Copied to clipboard!`);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen hero-gradient">
      {/* Video Ad Overlay — shown once per session */}
      <VideoAdOverlay />

      <Toaster position="top-center" />

      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="dots-pattern absolute inset-0 opacity-40" />
        <div className="relative max-w-6xl mx-auto px-4 py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span
                className="text-5xl"
                style={{ animation: "float 3s ease-in-out infinite" }}
              >
                🎨
              </span>
              <h1 className="text-6xl md:text-7xl font-display font-extrabold tracking-tight shimmer-text">
                Sticker World
              </h1>
              <span
                className="text-5xl"
                style={{ animation: "float 3s ease-in-out infinite 1.5s" }}
              >
                ✨
              </span>
            </div>
            <p className="text-xl md:text-2xl text-muted-foreground font-body font-medium mt-2 mb-8">
              Thousands of stickers for every mood 🎉
            </p>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="max-w-xl mx-auto relative"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <input
              data-ocid="search.search_input"
              type="text"
              placeholder="Search stickers, categories, tags…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-10 py-4 rounded-2xl border-2 border-border bg-card text-foreground font-body text-base shadow-sticker focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all placeholder:text-muted-foreground"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </motion.div>
        </div>
      </header>

      {/* Top Ad Banner (leaderboard) */}
      <div className="max-w-6xl mx-auto px-4 py-4" data-ocid="ad.top.banner">
        <AdBanner variant="leaderboard" />
      </div>

      <main className="max-w-6xl mx-auto px-4 pb-20">
        {/* Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex gap-2 overflow-x-auto pb-3 mb-8 scrollbar-none"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {(["All", ...CATEGORIES] as (Category | "All")[]).map((cat, idx) => {
            const isActive = activeCategory === cat;
            const color =
              cat === "All"
                ? "oklch(0.62 0.22 15)"
                : CATEGORY_COLORS[cat as Category];
            const bg =
              cat === "All"
                ? "oklch(0.97 0.04 15)"
                : CATEGORY_BG[cat as Category];
            const icon = cat === "All" ? "🌟" : CATEGORY_EMOJI[cat as Category];
            return (
              <button
                type="button"
                key={cat}
                data-ocid={`category.tab.${idx + 1}`}
                onClick={() => setActiveCategory(cat)}
                className="category-pill flex items-center gap-1.5 px-4 py-2 rounded-full font-body text-sm font-semibold whitespace-nowrap border-2 transition-all flex-shrink-0"
                style={{
                  backgroundColor: isActive ? color : bg,
                  color: isActive ? "white" : color,
                  borderColor: color,
                  boxShadow: isActive ? `0 4px 12px ${color}55` : "none",
                  transform: isActive ? "translateY(-2px)" : undefined,
                }}
              >
                <span>{icon}</span>
                <span>{cat}</span>
                <span
                  className="text-xs px-1.5 py-0.5 rounded-full font-bold"
                  style={{
                    backgroundColor: isActive
                      ? "rgba(255,255,255,0.25)"
                      : `${color}22`,
                    color: isActive ? "white" : color,
                  }}
                >
                  {categoryCounts[cat]}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Featured Strip (All tab only) */}
        <AnimatePresence>
          {activeCategory === "All" && !search && (
            <motion.section
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-10 overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-4">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-400" />
                <h2 className="font-display text-xl font-bold text-foreground">
                  Featured Stickers
                </h2>
              </div>
              <div
                className="flex gap-3 overflow-x-auto pb-3"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {featuredStickers.map((sticker) => (
                  <motion.button
                    key={sticker.id}
                    whileHover={{ scale: 1.12, rotate: -3 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedSticker(sticker)}
                    className="flex-shrink-0 flex flex-col items-center gap-1.5 p-4 rounded-2xl border-2 bg-card cursor-pointer shadow-sticker"
                    style={{
                      borderColor: CATEGORY_COLORS[sticker.category],
                      backgroundColor: CATEGORY_BG[sticker.category],
                      minWidth: 90,
                    }}
                  >
                    <span className="text-4xl leading-none">
                      {sticker.emoji}
                    </span>
                    <span className="text-xs font-semibold font-body text-foreground/80 text-center leading-tight max-w-[72px] truncate">
                      {sticker.name}
                    </span>
                    <span
                      className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: CATEGORY_COLORS[sticker.category],
                        color: "white",
                      }}
                    >
                      {sticker.category}
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Mid Ad Banner (rectangle) */}
        <div className="my-10" data-ocid="ad.mid.banner">
          <AdBanner variant="rectangle" />
        </div>

        {/* Sticker Grid */}
        {filteredStickers.length > 0 ? (
          <section>
            <p className="text-sm font-body text-muted-foreground mb-4">
              Showing <strong>{filteredStickers.length}</strong> stickers
              {activeCategory !== "All" && ` in ${activeCategory}`}
              {search && ` for "${search}"`}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
              {filteredStickers.map((sticker, i) => (
                <motion.button
                  key={sticker.id}
                  custom={i}
                  variants={STICKER_CARD_VARIANTS}
                  initial="hidden"
                  animate="visible"
                  data-ocid={`sticker.card.${i + 1}`}
                  onClick={() => setSelectedSticker(sticker)}
                  className="sticker-bounce group flex flex-col items-center gap-2 p-4 rounded-2xl border-2 bg-card cursor-pointer shadow-sticker text-center"
                  style={{
                    borderColor: `${CATEGORY_COLORS[sticker.category]}55`,
                  }}
                >
                  <span
                    className="sticker-emoji text-5xl leading-none"
                    style={{ fontSize: "3.25rem" }}
                  >
                    {sticker.emoji}
                  </span>
                  <span className="text-xs font-semibold font-body text-foreground/80 leading-tight line-clamp-2">
                    {sticker.name}
                  </span>
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{
                      backgroundColor: CATEGORY_BG[sticker.category],
                      color: CATEGORY_COLORS[sticker.category],
                    }}
                  >
                    {sticker.category}
                  </span>
                </motion.button>
              ))}
            </div>
          </section>
        ) : (
          <motion.div
            data-ocid="stickers.empty_state"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-24 flex flex-col items-center gap-4"
          >
            <span className="text-7xl">🔍</span>
            <h3 className="font-display text-2xl font-bold text-foreground">
              No stickers found
            </h3>
            <p className="text-muted-foreground font-body">
              Try a different search term or category
            </p>
            <Button
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
              className="mt-2"
            >
              Clear filters
            </Button>
          </motion.div>
        )}
      </main>

      {/* Sticker Detail Modal */}
      <Dialog
        open={!!selectedSticker}
        onOpenChange={(open) => !open && setSelectedSticker(null)}
      >
        <DialogContent
          data-ocid="sticker.dialog"
          className="max-w-md rounded-3xl border-2 p-0 overflow-hidden"
          style={{
            borderColor: selectedSticker
              ? `${CATEGORY_COLORS[selectedSticker.category]}88`
              : undefined,
          }}
        >
          {selectedSticker && (
            <>
              {/* Modal header with category color bg */}
              <div
                className="flex flex-col items-center pt-10 pb-8 px-8 relative"
                style={{
                  backgroundColor: CATEGORY_BG[selectedSticker.category],
                }}
              >
                <motion.span
                  key={selectedSticker.id}
                  initial={{ scale: 0.5, rotate: -15 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 280, damping: 18 }}
                  style={{ fontSize: "6rem", lineHeight: 1 }}
                >
                  {selectedSticker.emoji}
                </motion.span>
              </div>

              <div className="px-8 py-6">
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl font-bold text-foreground flex items-center gap-3">
                    {selectedSticker.name}
                    <Badge
                      className="text-xs font-bold"
                      style={{
                        backgroundColor: CATEGORY_BG[selectedSticker.category],
                        color: CATEGORY_COLORS[selectedSticker.category],
                        border: `1.5px solid ${CATEGORY_COLORS[selectedSticker.category]}66`,
                      }}
                    >
                      {CATEGORY_EMOJI[selectedSticker.category]}{" "}
                      {selectedSticker.category}
                    </Badge>
                  </DialogTitle>
                </DialogHeader>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {selectedSticker.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-xs font-semibold font-body bg-muted text-muted-foreground"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Copy button */}
                <Button
                  data-ocid="sticker.primary_button"
                  onClick={handleCopy}
                  className="w-full mt-5 rounded-xl h-12 text-base font-bold font-body gap-2"
                  style={{
                    backgroundColor: CATEGORY_COLORS[selectedSticker.category],
                    color: "white",
                  }}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" /> Copy Sticker
                    </>
                  )}
                </Button>

                {/* Similar stickers */}
                {similarStickers.length > 0 && (
                  <div className="mt-6">
                    <p className="text-xs font-bold font-body text-muted-foreground uppercase tracking-widest mb-3">
                      More from {selectedSticker.category}
                    </p>
                    <div
                      className="flex gap-2 overflow-x-auto pb-1"
                      style={{ scrollbarWidth: "none" }}
                    >
                      {similarStickers.map((s) => (
                        <button
                          type="button"
                          key={s.id}
                          onClick={() => setSelectedSticker(s)}
                          className="flex-shrink-0 flex flex-col items-center gap-1 p-2.5 rounded-xl border hover:scale-110 transition-transform"
                          style={{
                            borderColor: `${CATEGORY_COLORS[s.category]}44`,
                            backgroundColor: CATEGORY_BG[s.category],
                          }}
                        >
                          <span style={{ fontSize: "2rem" }}>{s.emoji}</span>
                          <span className="text-[10px] font-semibold font-body text-foreground/70 max-w-[52px] truncate">
                            {s.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Close button */}
                <button
                  type="button"
                  data-ocid="sticker.close_button"
                  onClick={() => setSelectedSticker(null)}
                  className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-card/80 hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Footer Ad Banner (leaderboard) */}
      <div className="max-w-6xl mx-auto px-4 pb-6" data-ocid="ad.footer.banner">
        <AdBanner variant="leaderboard" />
      </div>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 backdrop-blur-sm py-8 text-center">
        <p className="text-sm text-muted-foreground font-body">
          © {new Date().getFullYear()}. Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold hover:text-foreground transition-colors"
            style={{ color: "oklch(0.62 0.22 15)" }}
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
