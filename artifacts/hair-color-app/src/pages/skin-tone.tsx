import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { PageTransition, StaggerContainer, StaggerItem } from "@/components/layout/PageTransition";
import { colorData, skinTones } from "@/lib/data";
import { Wand2, ChevronRight } from "lucide-react";

export default function SkinTone() {
  const [selected, setSelected] = useState<string | null>(null);

  const selectedTone = skinTones.find((t) => t.id === selected);
  const recommendedColors = selectedTone
    ? selectedTone.recommendations.map((id) => colorData.find((c) => c.id === id)).filter(Boolean)
    : [];

  return (
    <PageTransition className="pb-28">
      <div className="max-w-6xl mx-auto px-6 pt-14">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">Personalised for You</p>
          <h1 className="font-serif text-5xl sm:text-6xl tracking-tight mb-5">Your Perfect Match</h1>
          <p className="text-foreground/60 font-light text-lg max-w-xl mx-auto leading-relaxed">
            Great hair color begins with understanding your complexion. Select your skin tone and let us curate a palette designed exclusively for you.
          </p>
        </div>

        {/* Skin Tone Selector */}
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {skinTones.map((tone) => (
            <StaggerItem key={tone.id}>
              <motion.button
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelected(tone.id === selected ? null : tone.id)}
                data-testid={`button-skin-tone-${tone.id}`}
                className={`w-full text-left group transition-all duration-500 rounded-sm overflow-hidden border ${
                  selected === tone.id
                    ? "border-primary shadow-xl shadow-primary/15 ring-1 ring-primary"
                    : "border-border/40 hover:border-border/80 hover:shadow-lg"
                }`}
              >
                {/* Swatch */}
                <div
                  className="w-full aspect-square relative overflow-hidden"
                  style={{ background: tone.gradient }}
                >
                  {/* Shine */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-black/20" />
                  {/* Inner ring */}
                  <div className="absolute inset-4 rounded-full border-2 border-white/20" />
                  <div className="absolute inset-6 rounded-full" style={{ background: tone.gradient, filter: "brightness(1.1)" }} />

                  {/* Selected indicator */}
                  <AnimatePresence>
                    {selected === tone.id && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm"
                      >
                        <div className="w-10 h-10 rounded-full bg-primary/90 flex items-center justify-center shadow-lg">
                          <ChevronRight className="w-5 h-5 text-white" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Info */}
                <div className="p-5 bg-card">
                  <h3 className="font-serif text-xl mb-1">{tone.name}</h3>
                  <p className="text-xs text-muted-foreground font-light leading-relaxed">{tone.description}</p>
                </div>
              </motion.button>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Recommendations Panel */}
        <AnimatePresence mode="wait">
          {selectedTone && (
            <motion.div
              key={selectedTone.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Section divider */}
              <div className="flex items-center gap-6 mb-10">
                <div className="flex-1 h-px bg-border/50" />
                <div className="text-center">
                  <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-1">Curated For</p>
                  <h2 className="font-serif text-3xl">{selectedTone.name} Skin</h2>
                </div>
                <div className="flex-1 h-px bg-border/50" />
              </div>

              <p className="text-center text-foreground/60 font-light mb-12 max-w-lg mx-auto">
                These four shades have been selected by our master colorists to harmonise beautifully with your complexion.
              </p>

              {/* Color cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {recommendedColors.map((color, i) => {
                  if (!color) return null;
                  return (
                    <motion.div
                      key={color.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="group overflow-hidden rounded-sm border border-border/40 hover:border-border/80 hover:shadow-xl transition-all duration-500"
                      data-testid={`card-recommendation-${color.id}`}
                    >
                      {/* Hair visualization */}
                      <div
                        className="w-full aspect-[3/4] relative overflow-hidden transition-transform duration-700 group-hover:scale-105"
                        style={{ background: color.gradient }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/40" />
                        <div className="absolute top-0 inset-x-0 h-1/3 bg-gradient-to-b from-white/15 to-transparent" />
                        {/* Recommendation badge */}
                        <div className="absolute top-3 left-3 px-2.5 py-1 bg-black/50 backdrop-blur-sm text-white text-[9px] uppercase tracking-widest rounded-sm border border-white/10">
                          Recommended
                        </div>
                      </div>

                      {/* Info */}
                      <div className="p-5 bg-card">
                        <p className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground mb-1">{color.category}</p>
                        <h3 className="font-serif text-lg mb-2">{color.name}</h3>
                        <p className="text-xs text-foreground/60 font-light mb-4 leading-relaxed">{color.description}</p>
                        <Link href={`/try-on?color=${color.id}`}>
                          <button
                            className="w-full flex items-center justify-center gap-2 py-2.5 text-xs tracking-widest uppercase bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 hover:border-primary/40 rounded-sm transition-all duration-300 font-medium"
                            data-testid={`button-try-${color.id}`}
                          >
                            <Wand2 className="w-3.5 h-3.5" />
                            Try This
                          </button>
                        </Link>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* CTA */}
              <div className="mt-14 text-center">
                <Link href="/explore">
                  <button
                    className="inline-flex items-center gap-3 px-12 py-4 bg-foreground text-background text-sm tracking-widest uppercase font-medium rounded-sm hover:bg-foreground/90 transition-colors"
                    data-testid="button-explore-all"
                  >
                    Explore Full Gallery
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty state */}
        {!selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 text-muted-foreground"
          >
            <div className="w-16 h-16 rounded-full border-2 border-dashed border-border/50 flex items-center justify-center mx-auto mb-4">
              <Wand2 className="w-6 h-6 text-muted-foreground/50" />
            </div>
            <p className="font-serif text-xl text-foreground/40">Select your skin tone above to reveal your palette</p>
          </motion.div>
        )}
      </div>
    </PageTransition>
  );
}
