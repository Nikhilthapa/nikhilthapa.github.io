import type { LucideIcon } from "lucide-react";
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import type { ContactItemType } from "@/types/portfolio";

export const contactItemIconMap: Record<ContactItemType, LucideIcon> = {
  email: Mail,
  phone: Phone,
  location: MapPin,
};

export const socialIconMap: Record<string, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
};