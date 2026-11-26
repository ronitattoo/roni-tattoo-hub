import { useMemo, useState } from "react";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface PortfolioCardProps {
  embedLink: string;
  shareUrl: string;
  title: string;
  description: string;
  coverImageUrl?: string;
}

function makePlayerUrl(embedLink: string) {
  try {
    const url = new URL(embedLink);
    url.searchParams.set("autoplay", "1");
    url.searchParams.set("mute", "0");
    return url.toString();
  } catch {
    return embedLink;
  }
}

const PortfolioCard = ({
  embedLink,
  shareUrl,
  title,
  description,
  coverImageUrl,
}: PortfolioCardProps) => {
  const [open, setOpen] = useState(false);
  const playerUrl = useMemo(() => makePlayerUrl(embedLink), [embedLink]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          aria-label={`Watch ${title}`}
          className="relative aspect-square w-full h-auto p-0 rounded-none overflow-hidden bg-muted group hover:bg-muted focus-visible:ring-offset-2"
        >
          {coverImageUrl ? (
            <img
              src={coverImageUrl}
              alt={title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-secondary" />
          )}
          <div className="absolute inset-0 bg-player/10 group-hover:bg-player/0 transition-colors">
            <div className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-player/60 flex items-center justify-center">
              <Play className="w-3 h-3 text-foreground fill-current ml-0.5" />
            </div>
          </div>
        </Button>
      </DialogTrigger>
      <DialogContent variant="full">
        <DialogHeader className="sr-only">
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <div className="relative w-full h-full bg-player">
          <iframe
            src={playerUrl}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PortfolioCard;

