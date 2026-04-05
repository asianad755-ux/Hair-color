import { Link } from "wouter";
import { PageTransition, StaggerContainer, StaggerItem } from "@/components/layout/PageTransition";
import { colorData } from "@/lib/data";
import { ChevronRight, Droplets, Palette, Sparkles, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  // Get 4 distinct colors for the hero carousel
  const heroColors = [
    colorData.find(c => c.id === 'cherry-red'),
    colorData.find(c => c.id === 'platinum-blonde'),
    colorData.find(c => c.id === 'ocean-blue'),
    colorData.find(c => c.id === 'jet-black')
  ].filter(Boolean);

  return (
    <PageTransition className="pb-24">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden px-6 pt-10 pb-20">
        {/* Background Effects */}
        <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-[120px] animate-[float_8s_ease-in-out_infinite]" />
          <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-accent/20 rounded-full blur-[150px] animate-[float_10s_ease-in-out_infinite_reverse]" />
        </div>

        <StaggerContainer className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="flex-1 text-center lg:text-left space-y-8">
            <StaggerItem>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border/50 bg-background/50 backdrop-blur-sm mb-6">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-xs uppercase tracking-[0.2em] font-medium text-foreground/80">The Bespoke Color Atelier</span>
              </div>
            </StaggerItem>
            
            <StaggerItem>
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-serif leading-[1.1] tracking-tight">
                Find Your <br />
                <span className="italic text-primary/90">Perfect</span> Color
              </h1>
            </StaggerItem>
            
            <StaggerItem>
              <p className="text-lg sm:text-xl text-foreground/70 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
                Experience a world-class digital salon consultation. Discover opulent shades curated for your unique skin tone and aesthetic.
              </p>
            </StaggerItem>
            
            <StaggerItem className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start pt-4">
              <Link href="/explore">
                <Button size="lg" className="rounded-none px-10 py-7 font-serif text-lg tracking-widest bg-foreground text-background hover:bg-foreground/90 w-full sm:w-auto" data-testid="link-explore-hero">
                  EXPLORE GALLERY
                </Button>
              </Link>
              <Link href="/try-on" className="group flex items-center gap-3 font-serif text-lg tracking-wider hover:text-primary transition-colors" data-testid="link-tryon-hero">
                <span>VIRTUAL TRY-ON</span>
                <span className="p-2 rounded-full border border-border group-hover:border-primary transition-colors">
                  <ChevronRight className="w-4 h-4" />
                </span>
              </Link>
            </StaggerItem>
          </div>

          {/* Hero Visual - A beautiful CSS card composition */}
          <StaggerItem className="flex-1 w-full max-w-md lg:max-w-none relative">
            <div className="relative w-full aspect-[3/4] max-h-[600px] flex items-center justify-center">
              {heroColors.map((color, i) => (
                <div 
                  key={color?.id}
                  className="absolute inset-0 rounded-sm shadow-2xl transition-all duration-1000 ease-in-out border border-white/10 overflow-hidden"
                  style={{
                    background: color?.gradient,
                    transform: `rotate(${i * 6 - 9}deg) translateX(${i * 10}px) translateY(${i * -10}px)`,
                    zIndex: i,
                    opacity: i === heroColors.length - 1 ? 1 : 0.8,
                    boxShadow: i === heroColors.length - 1 ? '0 25px 50px -12px rgba(0, 0, 0, 0.5)' : 'none'
                  }}
                >
                  {/* Glass overlay at bottom of the top card */}
                  {i === heroColors.length - 1 && (
                    <div className="absolute bottom-0 inset-x-0 p-8 bg-black/40 backdrop-blur-md border-t border-white/10 text-white">
                      <div className="text-xs uppercase tracking-[0.2em] text-white/70 mb-2">{color?.category}</div>
                      <h3 className="font-serif text-3xl">{color?.name}</h3>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </StaggerItem>
        </StaggerContainer>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-secondary/30">
        <div className="container mx-auto max-w-7xl">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StaggerItem>
              <Link href="/explore" className="block group h-full">
                <div className="h-full p-10 bg-background border border-border/50 hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl relative overflow-hidden">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-8 text-primary group-hover:scale-110 transition-transform duration-500">
                    <Palette className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl mb-4">Curated Gallery</h3>
                  <p className="text-foreground/60 font-light leading-relaxed">Browse our opulent collection of natural, bold, and fantasy shades designed by master colorists.</p>
                </div>
              </Link>
            </StaggerItem>

            <StaggerItem>
              <Link href="/skin-tone" className="block group h-full">
                <div className="h-full p-10 bg-background border border-border/50 hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl relative overflow-hidden">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-8 text-primary group-hover:scale-110 transition-transform duration-500">
                    <Droplets className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl mb-4">Skin Tone Advisor</h3>
                  <p className="text-foreground/60 font-light leading-relaxed">Find harmony. Let us recommend the perfect palette to complement your unique complexion.</p>
                </div>
              </Link>
            </StaggerItem>

            <StaggerItem>
              <Link href="/try-on" className="block group h-full">
                <div className="h-full p-10 bg-background border border-border/50 hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl relative overflow-hidden">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-8 text-primary group-hover:scale-110 transition-transform duration-500">
                    <Wand2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl mb-4">Virtual Try-On</h3>
                  <p className="text-foreground/60 font-light leading-relaxed">Preview your transformation before you commit. Experience the magic of a digital consultation.</p>
                </div>
              </Link>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>
    </PageTransition>
  );
}
