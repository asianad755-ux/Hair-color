import { Link, useLocation } from "wouter";
import { useTheme } from "@/components/theme-provider";
import { Moon, Sun, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const [location] = useLocation();

  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md"
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 group">
          <Sparkles className="h-6 w-6 text-primary group-hover:rotate-12 transition-transform duration-500" />
          <span className="font-serif text-3xl tracking-wide font-medium text-foreground">Chromé</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/explore" className={`text-sm tracking-widest uppercase transition-colors hover:text-primary ${location === '/explore' ? 'text-primary font-medium' : 'text-foreground/70'}`}>
            Gallery
          </Link>
          <Link href="/skin-tone" className={`text-sm tracking-widest uppercase transition-colors hover:text-primary ${location === '/skin-tone' ? 'text-primary font-medium' : 'text-foreground/70'}`}>
            Advisor
          </Link>
          <Link href="/try-on" className={`text-sm tracking-widest uppercase transition-colors hover:text-primary ${location === '/try-on' ? 'text-primary font-medium' : 'text-foreground/70'}`}>
            Try On
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-full w-10 h-10 border border-transparent hover:border-border/50 text-foreground/80 hover:text-foreground"
            data-testid="button-theme-toggle"
          >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          <Button className="hidden sm:flex rounded-none px-8 font-serif tracking-widest font-medium bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20" data-testid="button-book-now">
            BOOK NOW
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
