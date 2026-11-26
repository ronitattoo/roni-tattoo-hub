import { Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const SocialLinks = () => {
  return (
    <aside className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 flex gap-2" aria-label="Social media links">
      <a
        href="https://www.tiktok.com/@ronitattoo_artist"
        target="_blank"
        rel="noopener noreferrer"
        className="transition-smooth"
        aria-label="Follow Roni Tattoo Artist on TikTok"
        title="TikTok"
      >
        <Button
          size="lg"
          variant="outline"
          className="rounded-full w-10 h-10 p-0 border-border bg-background hover:bg-secondary hover:text-foreground"
        >
          <svg
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
          </svg>
        </Button>
      </a>
      
      <a
        href="https://www.instagram.com/ronitattoo_artist"
        target="_blank"
        rel="noopener noreferrer"
        className="transition-smooth"
        aria-label="Follow Roni Tattoo Artist on Instagram"
        title="Instagram"
      >
        <Button
          size="lg"
          variant="outline"
          className="rounded-full w-10 h-10 p-0 border-border bg-background hover:bg-secondary hover:text-foreground"
        >
          <Instagram className="h-6 w-6" aria-hidden="true" />
        </Button>
      </a>
    </aside>
  );
};

export default SocialLinks;
