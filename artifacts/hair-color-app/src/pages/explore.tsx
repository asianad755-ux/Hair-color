import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { PageTransition, StaggerContainer, StaggerItem } from "@/components/layout/PageTransition";
import { colorData, HairColor, ColorCategory } from "@/lib/data";
import { Heart, Wand2 } from "lucide-react";

const CATEGORIES: ColorCategory[] = [
  "Natural Colors",
  "Blonde Shades",
  "Bold Colors",
  "Fantasy Colors",
  "Highlights & Ombre",
];

function ColorCard({ color, saved, onSave, onSelect, selected }: {
  color: HairColor;
  saved: boolean;
  onSave: () => void;
  onSelect: () => void;
  selected: boolean;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative cursor-pointer overflow-hidden rounded-sm border transition-all duration-500 ${
        selected
          ? "border-primary shadow-lg shadow-primary/20 ring-1 ring-primary"
          : "border-border/40 hover:border-border/80 hover:shadow-xl"
      }`}
      onClick={onSelect}
      data-testid={`card-color-${color.id}`}
    >
      {/* Hair Visualization */}
      <div
        className="w-full aspect-[2/3] transition-transform duration-700 group-hover:scale-105"
        style={{ background: color.gradient }}
      >
        {/* Shine overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/30" />
        {/* Top glow */}
        <div className="absolute top-0 inset-x-0 h-1/3 bg-gradient-to-b from-white/20 to-transparent" />
      </div>

      {/* Card info */}
      <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 via-black/50 to-transparent text-white">
        <p className="text-xs uppercase tracking-[0.15em] text-white/60 mb-1">{color.category}</p>
        <h3 className="font-serif text-lg leading-tight">{color.name}</h3>
        <p className="text-xs text-white/60 mt-1 font-light">{color.description}</p>
      </div>

      {/* Selected badge */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="absolute top-3 left-3 px-2.5 py-1 bg-primary text-primary-foreground text-[10px] uppercase tracking-widest font-semibold rounded-sm"
          >
            Selected
          </motion.div>
        )}
      </AnimatePresence>

      {/* Save button */}
      <button
        className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-300 ${
          saved
            ? "bg-primary/90 text-white"
            : "bg-black/40 text-white/70 hover:bg-black/60 hover:text-white"
        }`}
        onClick={(e) => { e.stopPropagation(); onSave(); }}
        data-testid={`button-save-${color.id}`}
      >
        <Heart className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
      </button>
    </motion.div>
  );
}

export default function Explore() {
  const [activeCategory, setActiveCategory] = useState<ColorCategory>("Natural Colors");
  const [selected, setSelected] = useState<string | null>(null);
  const [saved, setSaved] = useState<Set<string>>(new Set());

  const filtered = colorData.filter((c) => c.category === activeCategory);

  const toggleSave = (id: string) => {
    setSaved((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const selectedColor = colorData.find((c) => c.id === selected);

  return (
    <PageTransition className="pb-24">
      <div className="max-w-7xl mx-auto px-6 pt-14">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">The Collection</p>
          <h1 className="font-serif text-5xl sm:text-6xl tracking-tight mb-4">Color Gallery</h1>
          <p className="text-foreground/60 font-light max-w-xl mx-auto">
            Over thirty opulent shades, from timeless naturals to avant-garde fantasies. Each crafted with salon precision.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto pb-2 mb-12 justify-start sm:justify-center no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              data-testid={`tab-category-${cat.toLowerCase().replace(/\s+/g, "-")}`}
              className={`relative whitespace-nowrap px-5 py-2.5 text-sm tracking-widest uppercase transition-all duration-300 rounded-sm font-medium flex-shrink-0 ${
                activeCategory === cat
                  ? "text-primary-foreground bg-primary"
                  : "text-foreground/60 hover:text-foreground border border-border/40 hover:border-border/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Color Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((color) => (
              <ColorCard
                key={color.id}
                color={color}
                saved={saved.has(color.id)}
                onSave={() => toggleSave(color.id)}
                onSelect={() => setSelected(selected === color.id ? null : color.id)}
                selected={selected === color.id}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Selected Color Detail Panel */}
        <AnimatePresence>
          {selectedColor && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-16 rounded-sm border border-border/50 bg-card overflow-hidden"
              data-testid="panel-selected-color"
            >
              <div className="flex flex-col md:flex-row items-stretch">
                {/* Color Swatch */}
                <div
                  className="w-full md:w-64 h-52 md:h-auto flex-shrink-0 relative"
                  style={{ background: selectedColor.gradient }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/20" />
                  <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/30" />
                </div>
                {/* Info */}
                <div className="flex-1 p-8 md:p-12 flex flex-col justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">{selectedColor.category}</p>
                    <h2 className="font-serif text-4xl mb-3">{selectedColor.name}</h2>
                    <p className="text-foreground/70 font-light text-lg">{selectedColor.description}</p>
                  </div>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <Link href={`/try-on?color=${selectedColor.id}`}>
                      <button className="flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground text-sm tracking-widest uppercase font-medium rounded-sm hover:bg-primary/90 transition-colors" data-testid="button-try-color">
                        <Wand2 className="w-4 h-4" />
                        Try This Color
                      </button>
                    </Link>
                    <button
                      onClick={() => toggleSave(selectedColor.id)}
                      className={`flex items-center gap-2 px-8 py-3.5 text-sm tracking-widest uppercase font-medium rounded-sm border transition-colors ${
                        saved.has(selectedColor.id)
                          ? "bg-primary/10 border-primary/40 text-primary"
                          : "border-border/60 text-foreground/70 hover:border-border hover:text-foreground"
                      }`}
                      data-testid="button-save-selected"
                    >
                      <Heart className={`w-4 h-4 ${saved.has(selectedColor.id) ? "fill-current" : ""}`} />
                      {saved.has(selectedColor.id) ? "Saved" : "Save"}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
