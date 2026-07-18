export const brand = {
  name: "pet care",
  slogan: "Family Environment Care",
  tagline: "Because they are not just pets, they are family.",
  promise: "More than care, we build bonds.",
  phoneDisplay: "+90 539 111 24 23",
  phoneTel: "+905391112423",
  whatsapp: "https://wa.me/905391112423",
  languages: "We speak English & German",
} as const;

export const features = [
  {
    title: "Care filled with love",
    description:
      "We provide a safe, loving and happy environment for your pets while you are away.",
    tone: "blue" as const,
    icon: "paw",
  },
  {
    title: "Home-like environment",
    description: "A comfortable, clean and safe home where your pet feels like family.",
    tone: "green" as const,
    icon: "home",
  },
  {
    title: "Loving & caring staff",
    description: "We treat every pet with love, attention and personal care.",
    tone: "blue" as const,
    icon: "heart",
  },
  {
    title: "Safe & secure",
    description: "Your pet's safety is our top priority.",
    tone: "green" as const,
    icon: "shield",
  },
  {
    title: "Happy & active",
    description: "Playtime, walks and companionship to keep your pet happy and healthy.",
    tone: "blue" as const,
    icon: "play",
  },
  {
    title: "Connected with vet",
    description:
      "We are connected with a trusted vet for your pet's health and peace of mind.",
    tone: "green" as const,
    icon: "cross",
  },
] as const;
