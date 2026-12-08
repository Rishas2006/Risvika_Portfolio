import { Github, Globe, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import { portfolio as p } from "./portfolio";

export const contacts = [
  { label: "Email", value: p.email, href: `mailto:${p.email}`, Icon: Mail },
  { label: "WhatsApp", value: `+${p.contact.whatsapp}`, href: `https://wa.me/${p.contact.whatsapp}?text=${encodeURIComponent("Hello! I visited your portfolio and I'd like to connect.")}`, Icon: MessageCircle },
  { label: "LinkedIn", value: p.handles.linkedin, href: p.contact.linkedin, Icon: Linkedin },
  { label: "GitHub", value: p.handles.github, href: p.contact.github, Icon: Github },
  { label: "Instagram", value: p.handles.instagram, href: p.contact.instagram, Icon: Instagram },
  
];
