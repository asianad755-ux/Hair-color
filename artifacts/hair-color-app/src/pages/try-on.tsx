import { useState, useRef, useCallback } from "react";
import { useSearch } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { PageTransition } from "@/components/layout/PageTransition";
import { colorData, demoModels, HairColor } from "@/lib/data";
import { Upload, Wand2, Heart, ChevronDown, Check, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Slider } from "@/components/ui/slider";

const INTENSITY_LABELS = ["Light", "Medium", "Bold"];

function HairPreview({
  model,
  color,
  intensity,
  isAfter,
  uploadedImage,
}: {
  model: typeof demoModels[0] | null;
  color: HairColor | null;
  intensity: number;
  isAfter: boolean;
  uploadedImage: string | null;
}) {
  const hasSelection = model || uploadedImage;
  const showColor = isAfter && color && hasSelection;
  const opacity = [0.45, 0.72, 0.92][intensity];

  return (
    <div className="relative w-full aspect-[3/4] rounded-sm overflow-hidden border border-border/40 bg-muted/30">
      {uploadedImage ? (
        <img src={uploadedImage} alt="Your photo" className="w-full h-full object-cover object-top" />
      ) : model ? (
        /* CSS model silhouette */
        <div className="w-full h-full flex flex-col">
          {/* Head/face area */}
          <div className="flex-1 relative flex flex-col items-center justify-center" style={{ background: model.skinGradient }}>
            {/* Hair area on top */}
            <div
              className="absolute top-0 inset-x-0 h-[38%] transition-all duration-700"
              style={showColor ? { background: color.gradient, opacity } : { background: "linear-gradient(180deg, #1a1520 0%, #2c1e16 100%)", opacity: 1 }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-transparent" />
            </div>
            {/* Face circle */}
            <div
              className="relative z-10 w-28 h-36 rounded-full mt-16 shadow-lg"
              style={{ background: model.skinGradient }}
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 to-transparent" />
            </div>
            {/* Shoulders */}
            <div
              className="absolute bottom-0 inset-x-0 h-[30%] rounded-t-[60%]"
              style={{ background: model.skinGradient, filter: "brightness(0.85)" }}
            />
          </div>
        </div>
      ) : (
        /* Empty state */
        <div className="w-full h-full flex flex-col items-center justify-center gap-4 text-muted-foreground/50">
          <div className="w-20 h-20 rounded-full border-2 border-dashed border-border/40 flex items-center justify-center">
            <Upload className="w-8 h-8" />
          </div>
          <p className="font-serif text-lg text-center px-8">Choose a model or upload your photo</p>
        </div>
      )}

      {/* Color overlay on uploaded image */}
      {uploadedImage && showColor && (
        <div
          className="absolute top-0 inset-x-0 h-[45%] transition-all duration-700 pointer-events-none"
          style={{ background: color.gradient, opacity: opacity * 0.85, mixBlendMode: "multiply" }}
        />
      )}

      {/* Before/After label */}
      <div className="absolute top-4 left-4 px-3 py-1.5 rounded-sm bg-black/50 backdrop-blur-sm text-white text-xs uppercase tracking-widest border border-white/10">
        {isAfter ? "After" : "Before"}
      </div>

      {/* Color name badge */}
      {showColor && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 inset-x-4 p-4 rounded-sm bg-black/60 backdrop-blur-md border border-white/10 text-white"
        >
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/60 mb-1">{color.category}</p>
          <p className="font-serif text-lg">{color.name}</p>
        </motion.div>
      )}
    </div>
  );
}

export default function TryOn() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const initialColorId = params.get("color");

  const [selectedModel, setSelectedModel] = useState<typeof demoModels[0] | null>(null);
  const [selectedColor, setSelectedColor] = useState<HairColor | null>(
    initialColorId ? (colorData.find((c) => c.id === initialColorId) ?? null) : null
  );
  const [intensity, setIntensity] = useState(1);
  const [isAfter, setIsAfter] = useState(true);
  const [savedColors, setSavedColors] = useState<Set<string>>(new Set());
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string);
      setSelectedModel(null);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const toggleSave = (id: string) => {
    setSavedColors((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleBook = () => {
    toast({
      title: "Consultation Requested",
      description: "A Chromé stylist will reach out within 24 hours to confirm your appointment.",
    });
  };

  const hasPhoto = selectedModel !== null || uploadedImage !== null;

  return (
    <PageTransition className="pb-24">
      <div className="max-w-7xl mx-auto px-6 pt-14">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">Virtual Studio</p>
          <h1 className="font-serif text-5xl sm:text-6xl tracking-tight mb-4">Try It On</h1>
          <p className="text-foreground/60 font-light max-w-xl mx-auto">
            Experience your transformation before you commit. Upload your photo or choose a demo model, then select your color.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* LEFT — Preview */}
          <div className="space-y-5">
            {/* Before/After Toggle */}
            <div className="flex items-center gap-3 justify-between">
              <span className="text-sm font-medium text-foreground/70 uppercase tracking-wider">Preview</span>
              <div className="flex items-center gap-1 p-1 bg-muted/60 rounded-sm border border-border/30">
                <button
                  onClick={() => setIsAfter(false)}
                  className={`px-4 py-1.5 text-xs tracking-widest uppercase rounded-sm transition-all duration-300 ${
                    !isAfter ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-testid="button-toggle-before"
                >
                  Before
                </button>
                <button
                  onClick={() => setIsAfter(true)}
                  className={`px-4 py-1.5 text-xs tracking-widest uppercase rounded-sm transition-all duration-300 ${
                    isAfter ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-testid="button-toggle-after"
                >
                  After
                </button>
              </div>
            </div>

            <HairPreview
              model={selectedModel}
              color={selectedColor}
              intensity={intensity}
              isAfter={isAfter}
              uploadedImage={uploadedImage}
            />

            {/* Upload Area */}
            <div
              className={`relative border-2 border-dashed rounded-sm p-8 text-center transition-all duration-300 cursor-pointer group ${
                isDragging ? "border-primary bg-primary/5" : "border-border/40 hover:border-border/70 hover:bg-muted/30"
              }`}
              onClick={() => fileInputRef.current?.click()}
              onDrop={handleDrop}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              data-testid="dropzone-upload"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                data-testid="input-file-upload"
              />
              <Upload className={`w-6 h-6 mx-auto mb-2 transition-colors ${isDragging ? "text-primary" : "text-muted-foreground/50 group-hover:text-muted-foreground"}`} />
              <p className="text-sm font-light text-foreground/60">
                <span className="font-medium text-foreground/80">Upload your photo</span> or drag & drop
              </p>
              <p className="text-xs text-muted-foreground mt-1">PNG, JPG, WEBP up to 10MB</p>
            </div>

            {/* Demo Models */}
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">Or try with a demo model</p>
              <div className="flex gap-3">
                {demoModels.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => { setSelectedModel(model); setUploadedImage(null); }}
                    className={`relative w-14 h-14 rounded-full overflow-hidden border-2 transition-all duration-300 ${
                      selectedModel?.id === model.id && !uploadedImage
                        ? "border-primary shadow-lg shadow-primary/20 scale-110"
                        : "border-border/40 hover:border-border/80 hover:scale-105"
                    }`}
                    data-testid={`button-model-${model.id}`}
                  >
                    <div className="w-full h-full" style={{ background: model.skinGradient }} />
                    {selectedModel?.id === model.id && !uploadedImage && (
                      <div className="absolute inset-0 bg-primary/30 flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </button>
                ))}
                {uploadedImage && (
                  <button
                    onClick={() => { setUploadedImage(null); setSelectedModel(null); }}
                    className="w-14 h-14 rounded-full border-2 border-border/40 hover:border-destructive/50 flex items-center justify-center text-muted-foreground hover:text-destructive transition-all"
                    data-testid="button-clear-upload"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT — Color Picker */}
          <div className="space-y-7">
            {/* Selected Color Display */}
            <div className="flex items-center gap-4 p-5 rounded-sm border border-border/40 bg-card">
              {selectedColor ? (
                <>
                  <div className="w-14 h-14 rounded-sm flex-shrink-0 overflow-hidden" style={{ background: selectedColor.gradient }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{selectedColor.category}</p>
                    <p className="font-serif text-xl truncate">{selectedColor.name}</p>
                    <p className="text-xs text-foreground/60 font-light truncate">{selectedColor.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleSave(selectedColor.id)}
                      className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all ${
                        savedColors.has(selectedColor.id) ? "bg-primary/10 border-primary/30 text-primary" : "border-border/40 text-muted-foreground hover:text-foreground"
                      }`}
                      data-testid="button-save-color"
                    >
                      <Heart className={`w-4 h-4 ${savedColors.has(selectedColor.id) ? "fill-current" : ""}`} />
                    </button>
                  </div>
                </>
              ) : (
                <p className="text-sm text-muted-foreground font-light">No color selected — choose one below</p>
              )}
            </div>

            {/* Intensity Slider */}
            {selectedColor && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="space-y-3 px-1"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Color Intensity</p>
                  <span className="text-sm font-medium text-primary">{INTENSITY_LABELS[intensity]}</span>
                </div>
                <Slider
                  min={0}
                  max={2}
                  step={1}
                  value={[intensity]}
                  onValueChange={([v]) => setIntensity(v)}
                  className="w-full"
                  data-testid="slider-intensity"
                />
                <div className="flex justify-between text-[10px] text-muted-foreground uppercase tracking-wider">
                  <span>Light</span>
                  <span>Medium</span>
                  <span>Bold</span>
                </div>
              </motion.div>
            )}

            {/* Color Grid */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Choose Your Color</p>
                <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5 max-h-[420px] overflow-y-auto pr-1 no-scrollbar">
                {colorData.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => setSelectedColor(color)}
                    className={`relative aspect-square rounded-sm overflow-hidden border-2 transition-all duration-300 hover:scale-105 group ${
                      selectedColor?.id === color.id
                        ? "border-primary shadow-md shadow-primary/20 scale-105"
                        : "border-transparent hover:border-border/60"
                    }`}
                    data-testid={`button-pick-${color.id}`}
                    title={color.name}
                  >
                    <div className="w-full h-full" style={{ background: color.gradient }} />
                    <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/30" />
                    {selectedColor?.id === color.id && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                        <Check className="w-4 h-4 text-white drop-shadow-md" />
                      </div>
                    )}
                    {/* Tooltip on hover */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black/80 text-white text-[9px] rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                      {color.name}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-2">
              <button
                onClick={handleBook}
                disabled={!hasPhoto || !selectedColor}
                className="w-full flex items-center justify-center gap-2 py-4 bg-primary text-primary-foreground text-sm tracking-widest uppercase font-medium rounded-sm hover:bg-primary/90 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-primary/20"
                data-testid="button-book-consultation"
              >
                <Wand2 className="w-4 h-4" />
                Book a Consultation
              </button>
              {(!hasPhoto || !selectedColor) && (
                <p className="text-center text-xs text-muted-foreground">
                  {!hasPhoto ? "Choose a model or upload your photo" : "Select a hair color to continue"}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
