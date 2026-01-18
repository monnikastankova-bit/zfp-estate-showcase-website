import {
  Sparkles, Trees, Mountain, Droplets, Home, Building2, KeyRound, ShieldCheck, Leaf,
  Flame, Sofa, BedDouble, Bath, Car, MapPin, Bike, Waves, ChefHat, Camera, Briefcase,
  TrendingUp, Clock, Award, Mail, Phone, Bus, Users, Sun
} from "lucide-react";

export const iconMap = {
  sparkles: Sparkles,
  trees: Trees,
  mountain: Mountain,
  droplets: Droplets,
  home: Home,
  building: Building2,
  key: KeyRound,
  shield: ShieldCheck,
  leaf: Leaf,
  flame: Flame,
  sofa: Sofa,
  bed: BedDouble,
  bath: Bath,
  car: Car,
  mapPin: MapPin,
  bike: Bike,
  sauna: Waves,
  chefHat: ChefHat,
  camera: Camera,
  briefcase: Briefcase,
  trendingUp: TrendingUp,
  clock: Clock,
  award: Award,
  mail: Mail,
  phone: Phone,
  bus: Bus,
  users: Users,
  sun: Sun,
} as const;

export type IconKey = keyof typeof iconMap;

export function Icon({ name, className }: { name: IconKey; className?: string }) {
  const Cmp = iconMap[name];
  return <Cmp className={className} strokeWidth={1.5} />;
}
