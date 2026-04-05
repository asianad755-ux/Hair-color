export type ColorCategory = "Natural Colors" | "Blonde Shades" | "Bold Colors" | "Fantasy Colors" | "Highlights & Ombre";

export interface HairColor {
  id: string;
  name: string;
  category: ColorCategory;
  description: string;
  gradient: string;
}

export const colorData: HairColor[] = [
  // Natural Colors
  {
    id: "jet-black",
    name: "Jet Black",
    category: "Natural Colors",
    description: "Deepest black with subtle blue-violet iridescence.",
    gradient: "radial-gradient(ellipse at 30% 0%, rgba(40,35,60,0.8) 0%, transparent 60%), repeating-linear-gradient(175deg, #0a0a0f 0px, #1a1520 2px, #0d0d12 4px, #151015 6px, #0a0a0f 8px)"
  },
  {
    id: "soft-black",
    name: "Soft Black",
    category: "Natural Colors",
    description: "Very dark brown-black with a warm undertone.",
    gradient: "radial-gradient(ellipse at 35% 5%, rgba(60,50,45,0.7) 0%, transparent 65%), repeating-linear-gradient(178deg, #1a1816 0px, #2a2522 2px, #1f1c1a 4px, #25201d 6px, #1a1816 8px)"
  },
  {
    id: "espresso-brown",
    name: "Espresso Brown",
    category: "Natural Colors",
    description: "Rich deep brown with coffee tones.",
    gradient: "radial-gradient(ellipse at 40% 10%, rgba(80,55,40,0.8) 0%, transparent 70%), repeating-linear-gradient(182deg, #2c1e16 0px, #422d21 2px, #36241b 4px, #3d2a1f 6px, #2c1e16 8px)"
  },
  {
    id: "chocolate-brown",
    name: "Chocolate Brown",
    category: "Natural Colors",
    description: "Medium warm brown with caramel highlights.",
    gradient: "radial-gradient(ellipse at 45% 15%, rgba(120,80,50,0.8) 0%, transparent 70%), repeating-linear-gradient(176deg, #4a3220 0px, #6b452c 2px, #573924 4px, #614028 6px, #4a3220 8px)"
  },
  {
    id: "chestnut",
    name: "Chestnut",
    category: "Natural Colors",
    description: "Reddish-brown with warm autumn vibes.",
    gradient: "radial-gradient(ellipse at 30% 20%, rgba(140,70,40,0.8) 0%, transparent 75%), repeating-linear-gradient(180deg, #6e3720 0px, #944b2b 2px, #7c3f24 4px, #884628 6px, #6e3720 8px)"
  },
  {
    id: "warm-auburn",
    name: "Warm Auburn",
    category: "Natural Colors",
    description: "Deep reddish brown with golden flecks.",
    gradient: "radial-gradient(ellipse at 50% 0%, rgba(160,60,30,0.8) 0%, transparent 70%), repeating-linear-gradient(177deg, #85331a 0px, #b34422 2px, #963a1d 4px, #a64020 6px, #85331a 8px)"
  },

  // Blonde Shades
  {
    id: "golden-blonde",
    name: "Golden Blonde",
    category: "Blonde Shades",
    description: "Warm sunny honey gold.",
    gradient: "radial-gradient(ellipse at 40% 0%, rgba(255,220,100,0.6) 0%, transparent 50%), repeating-linear-gradient(178deg, #c8922a 0px, #e8b840 2px, #d4a030 4px, #f0c855 6px, #c08020 8px)"
  },
  {
    id: "ash-blonde",
    name: "Ash Blonde",
    category: "Blonde Shades",
    description: "Cool silvery beige blonde.",
    gradient: "radial-gradient(ellipse at 35% 5%, rgba(220,220,210,0.8) 0%, transparent 60%), repeating-linear-gradient(182deg, #a8a8a0 0px, #d0d0c8 2px, #b8b8b0 4px, #c8c8c0 6px, #a8a8a0 8px)"
  },
  {
    id: "platinum-blonde",
    name: "Platinum Blonde",
    category: "Blonde Shades",
    description: "Near-white with icy silver shimmer.",
    gradient: "radial-gradient(ellipse at 45% 10%, rgba(255,255,255,0.9) 0%, transparent 70%), repeating-linear-gradient(176deg, #e0e0e5 0px, #f8f8fa 2px, #ebebf0 4px, #f4f4f8 6px, #e0e0e5 8px)"
  },
  {
    id: "strawberry-blonde",
    name: "Strawberry Blonde",
    category: "Blonde Shades",
    description: "Golden with pink-peach warmth.",
    gradient: "radial-gradient(ellipse at 40% 0%, rgba(255,180,140,0.7) 0%, transparent 65%), repeating-linear-gradient(179deg, #d48a60 0px, #f0a880 2px, #e29870 4px, #ea9f78 6px, #d48a60 8px)"
  },
  {
    id: "champagne-blonde",
    name: "Champagne Blonde",
    category: "Blonde Shades",
    description: "Pale gold with bubbly warmth.",
    gradient: "radial-gradient(ellipse at 30% 15%, rgba(250,230,190,0.8) 0%, transparent 70%), repeating-linear-gradient(181deg, #d2be96 0px, #f4e2b4 2px, #e0cea4 4px, #ebd8ac 6px, #d2be96 8px)"
  },
  {
    id: "dirty-blonde",
    name: "Dirty Blonde",
    category: "Blonde Shades",
    description: "Golden-brown mix, beautifully sun-kissed.",
    gradient: "radial-gradient(ellipse at 50% 5%, rgba(200,160,110,0.7) 0%, transparent 60%), repeating-linear-gradient(177deg, #987a52 0px, #c09f6f 2px, #ab8c5f 4px, #b69666 6px, #987a52 8px)"
  },

  // Bold Colors
  {
    id: "classic-red",
    name: "Classic Red",
    category: "Bold Colors",
    description: "Vibrant fire engine red, ultra glossy.",
    gradient: "radial-gradient(ellipse at 40% 10%, rgba(255,50,50,0.8) 0%, transparent 70%), repeating-linear-gradient(175deg, #a00000 0px, #e01010 2px, #bc0808 4px, #cc0c0c 6px, #a00000 8px)"
  },
  {
    id: "burgundy",
    name: "Burgundy",
    category: "Bold Colors",
    description: "Deep wine red-purple.",
    gradient: "radial-gradient(ellipse at 35% 0%, rgba(120,20,50,0.8) 0%, transparent 65%), repeating-linear-gradient(180deg, #4a0a1e 0px, #781432 2px, #5c0f26 4px, #68122c 6px, #4a0a1e 8px)"
  },
  {
    id: "copper",
    name: "Copper",
    category: "Bold Colors",
    description: "Warm bright orange-red metallic.",
    gradient: "radial-gradient(ellipse at 45% 5%, rgba(255,120,50,0.8) 0%, transparent 70%), repeating-linear-gradient(178deg, #b84d1a 0px, #f26622 2px, #cc571e 4px, #df5f20 6px, #b84d1a 8px)"
  },
  {
    id: "mahogany-red",
    name: "Mahogany Red",
    category: "Bold Colors",
    description: "Dark reddish-brown, rich and elegant.",
    gradient: "radial-gradient(ellipse at 30% 10%, rgba(140,40,30,0.8) 0%, transparent 60%), repeating-linear-gradient(182deg, #5c1810 0px, #8a241a 2px, #6e1c14 4px, #7a2016 6px, #5c1810 8px)"
  },
  {
    id: "cherry-red",
    name: "Cherry Red",
    category: "Bold Colors",
    description: "Bright cherry, playful and bold.",
    gradient: "radial-gradient(ellipse at 50% 0%, rgba(220,30,70,0.8) 0%, transparent 65%), repeating-linear-gradient(176deg, #960a26 0px, #d4143a 2px, #b00f2e 4px, #c21234 6px, #960a26 8px)"
  },
  {
    id: "russet",
    name: "Russet",
    category: "Bold Colors",
    description: "Earthy red-orange, natural warmth.",
    gradient: "radial-gradient(ellipse at 40% 15%, rgba(180,80,40,0.8) 0%, transparent 70%), repeating-linear-gradient(181deg, #7c3418 0px, #ad4a22 2px, #8e3e1c 4px, #9d4420 6px, #7c3418 8px)"
  },

  // Fantasy Colors
  {
    id: "ocean-blue",
    name: "Ocean Blue",
    category: "Fantasy Colors",
    description: "Deep navy to cerulean, iridescent.",
    gradient: "radial-gradient(ellipse at 35% 5%, rgba(40,100,200,0.8) 0%, transparent 65%), repeating-linear-gradient(177deg, #102a5c 0px, #1a428a 2px, #153673 4px, #173b7e 6px, #102a5c 8px)"
  },
  {
    id: "pastel-pink",
    name: "Pastel Pink",
    category: "Fantasy Colors",
    description: "Soft cotton candy pink, dreamy.",
    gradient: "radial-gradient(ellipse at 45% 10%, rgba(255,180,200,0.8) 0%, transparent 70%), repeating-linear-gradient(180deg, #d48a9e 0px, #f8a8bc 2px, #e298ac 4px, #eba2b4 6px, #d48a9e 8px)"
  },
  {
    id: "violet-purple",
    name: "Violet Purple",
    category: "Fantasy Colors",
    description: "Rich jewel-toned purple.",
    gradient: "radial-gradient(ellipse at 40% 0%, rgba(120,50,180,0.8) 0%, transparent 60%), repeating-linear-gradient(175deg, #3d1a5c 0px, #622a8a 2px, #4d2073 4px, #56247e 6px, #3d1a5c 8px)"
  },
  {
    id: "silver-grey",
    name: "Silver/Grey",
    category: "Fantasy Colors",
    description: "Metallic silver with lavender tones.",
    gradient: "radial-gradient(ellipse at 30% 5%, rgba(200,200,210,0.8) 0%, transparent 65%), repeating-linear-gradient(182deg, #8a8a94 0px, #b4b4c0 2px, #9d9da8 4px, #a8a8b4 6px, #8a8a94 8px)"
  },
  {
    id: "teal",
    name: "Teal",
    category: "Fantasy Colors",
    description: "Deep blue-green ocean.",
    gradient: "radial-gradient(ellipse at 50% 10%, rgba(30,150,140,0.8) 0%, transparent 70%), repeating-linear-gradient(178deg, #0f4a45 0px, #18736c 2px, #135d58 4px, #166862 6px, #0f4a45 8px)"
  },
  {
    id: "rose-gold",
    name: "Rose Gold",
    category: "Fantasy Colors",
    description: "Warm blush pink-gold metallic.",
    gradient: "radial-gradient(ellipse at 40% 15%, rgba(240,160,140,0.8) 0%, transparent 75%), repeating-linear-gradient(176deg, #ba7868 0px, #e69886 2px, #ca8675 4px, #d88f7c 6px, #ba7868 8px)"
  },

  // Highlights & Ombre
  {
    id: "sun-kissed-highlights",
    name: "Sun-Kissed",
    category: "Highlights & Ombre",
    description: "Natural blonde on brunette.",
    gradient: "radial-gradient(ellipse at 45% 0%, rgba(220,180,100,0.6) 0%, transparent 50%), repeating-linear-gradient(180deg, #4a3220 0px, #c8922a 2px, #573924 4px, #e8b840 6px, #4a3220 8px)"
  },
  {
    id: "balayage",
    name: "Balayage",
    category: "Highlights & Ombre",
    description: "Hand-painted natural graduation.",
    gradient: "radial-gradient(ellipse at 50% 20%, rgba(210,160,90,0.7) 0%, transparent 60%), linear-gradient(180deg, #36241b 0%, #614028 40%, #c8922a 100%)"
  },
  {
    id: "reverse-ombre",
    name: "Reverse Ombre",
    category: "Highlights & Ombre",
    description: "Light to dark, roots fade out.",
    gradient: "linear-gradient(180deg, #d4a030 0%, #85331a 50%, #2c1e16 100%)"
  },
  {
    id: "color-melt",
    name: "Color Melt",
    category: "Highlights & Ombre",
    description: "Seamless multi-tone blend.",
    gradient: "linear-gradient(180deg, #2c1e16 0%, #781432 40%, #e01010 100%)"
  },
  {
    id: "peekaboo-highlights",
    name: "Peekaboo",
    category: "Highlights & Ombre",
    description: "Hidden color reveals underneath.",
    gradient: "repeating-linear-gradient(178deg, #1a1520 0px, #1a1520 8px, #d4143a 10px, #1a1520 12px)"
  },
  {
    id: "chunky-highlights",
    name: "Chunky Highlights",
    category: "Highlights & Ombre",
    description: "Bold dramatic contrast sections.",
    gradient: "repeating-linear-gradient(180deg, #2c1e16 0px, #2c1e16 20px, #f4e2b4 20px, #f4e2b4 40px)"
  }
];

export const skinTones = [
  {
    id: "fair",
    name: "Fair",
    gradient: "linear-gradient(135deg, #ffe0d0 0%, #fbd1bd 100%)",
    description: "Light skin tones with cool or pink undertones.",
    recommendations: ["platinum-blonde", "ash-blonde", "pastel-pink", "silver-grey"]
  },
  {
    id: "wheatish",
    name: "Wheatish",
    gradient: "linear-gradient(135deg, #e5b890 0%, #d5a479 100%)",
    description: "Medium skin tones with warm or golden undertones.",
    recommendations: ["chocolate-brown", "burgundy", "copper", "champagne-blonde"]
  },
  {
    id: "dusky",
    name: "Dusky",
    gradient: "linear-gradient(135deg, #a67252 0%, #905e3f 100%)",
    description: "Rich medium-deep skin tones with warm undertones.",
    recommendations: ["espresso-brown", "mahogany-red", "violet-purple", "russet"]
  },
  {
    id: "dark",
    name: "Dark",
    gradient: "linear-gradient(135deg, #593522 0%, #432515 100%)",
    description: "Deep skin tones with cool or neutral undertones.",
    recommendations: ["jet-black", "classic-red", "ocean-blue", "cherry-red"]
  }
];

export const demoModels = [
  {
    id: "model-1",
    name: "Model 1",
    skinGradient: "linear-gradient(135deg, #ffe0d0 0%, #fbd1bd 100%)"
  },
  {
    id: "model-2",
    name: "Model 2",
    skinGradient: "linear-gradient(135deg, #e5b890 0%, #d5a479 100%)"
  },
  {
    id: "model-3",
    name: "Model 3",
    skinGradient: "linear-gradient(135deg, #a67252 0%, #905e3f 100%)"
  },
  {
    id: "model-4",
    name: "Model 4",
    skinGradient: "linear-gradient(135deg, #593522 0%, #432515 100%)"
  }
];
