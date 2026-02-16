import { useState } from "react";
import { X } from "lucide-react";

interface TileData {
  title: string;
  subtitle: string;
  bg: string;
  content: string;
  layout: string;
}

const tiles: TileData[] = [
  {
    title: "Enterprise",
    subtitle: "Enabling complete AI adoption.",
    bg: "bg-pink",
    content:
      "We partner with enterprise organizations to embed AI across every layer of their operations — from strategy to deployment. Our approach ensures AI adoption that drives measurable ROI, not just pilot projects.",
    layout:
      "md:col-start-1 md:row-start-1 lg:col-start-1 lg:row-start-1",
  },
  {
    title: "Small Businesses",
    subtitle: "Building complete software and IT infrastructure.",
    bg: "bg-navy",
    content:
      "Small businesses deserve enterprise-grade technology. We design and build complete software ecosystems — from cloud infrastructure to custom applications — tailored to your scale and budget.",
    layout:
      "md:col-start-2 md:row-start-1 lg:col-start-2 lg:row-start-1",
  },
  {
    title: "R&D",
    subtitle: "Access the moving top innovators.",
    bg: "bg-navy-deep",
    content:
      "Our R&D division connects you with cutting-edge research and the brightest minds in technology. We translate academic breakthroughs into practical business advantages.",
    layout:
      "md:col-start-2 md:row-start-2 lg:col-start-3 lg:row-start-1",
  },
  {
    title: "Team",
    subtitle: "Meet the people behind Devtir.",
    bg: "bg-navy",
    content:
      "Our team combines decades of experience in software engineering, AI research, and business consulting. Every member is selected for their ability to deliver transformative results.",
    layout:
      "md:col-start-1 md:row-start-2 lg:col-start-1 lg:row-start-2",
  },
  {
    title: "Why Inefficiency Exists",
    subtitle: "Understanding the root cause.",
    bg: "bg-gray-dark",
    content:
      "Inefficiency isn't a technology problem — it's a systems problem. Legacy processes, siloed teams, and misaligned incentives create friction that compounds over time. We diagnose and dismantle these barriers.",
    layout:
      "md:col-start-1 md:row-start-3 lg:col-start-2 lg:row-start-2",
  },
  {
    title: "What Is a Consultant?",
    subtitle: "Redefining the role.",
    bg: "bg-black-rich",
    content:
      "A consultant isn't someone who tells you what you already know. At Devtir, consulting means embedding with your team, understanding your challenges deeply, and building solutions that outlast our engagement.",
    layout:
      "md:col-start-2 md:row-start-3 lg:col-start-3 lg:row-start-2",
  },
];

interface TileGridProps {
  compact?: boolean;
  fitToContainer?: boolean;
}

const TileGrid = ({ compact = false, fitToContainer = false }: TileGridProps) => {
  const [expanded, setExpanded] = useState<number | null>(null);
  const isFitted = compact || fitToContainer;
  const sectionHeight = isFitted ? "h-full" : "min-h-svh";
  const gridHeight = isFitted ? "h-full" : "min-h-svh";
  const tileMinHeight = isFitted ? "min-h-0" : "min-h-[16svh] md:min-h-0";
  const tilePadding = compact ? "p-4 md:p-5" : fitToContainer ? "p-5 md:p-6" : "p-6 md:p-8";
  const overlayPadding = compact ? "p-6 md:p-10" : fitToContainer ? "p-7 md:p-10" : "p-8 md:p-12";
  const gridGutter = isFitted ? "gap-2 md:gap-3 p-2 md:p-3" : "";
  const titleSize = compact ? "text-base md:text-lg" : "text-lg md:text-xl";
  const overlayHeight = isFitted ? "h-full" : "min-h-svh";

  return (
    <section className={`relative w-full ${sectionHeight}`}>
      <div
        className={`grid ${gridHeight} ${gridGutter} grid-cols-1 grid-rows-6 md:grid-cols-2 md:grid-rows-3 lg:grid-cols-3 lg:grid-rows-2 transition-opacity duration-300 ${
          expanded !== null ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        {tiles.map((tile, i) => (
          <button
            key={tile.title}
            onClick={() => setExpanded(i)}
            className={`${tile.bg} ${tile.layout} ${tilePadding} ${tileMinHeight} text-primary-foreground flex flex-col justify-end text-left transition-all duration-300 hover:brightness-110 cursor-pointer`}
          >
            <h3 className={`${titleSize} font-bold mb-1`}>{tile.title}</h3>
            <p className="text-sm opacity-80">{tile.subtitle}</p>
          </button>
        ))}
      </div>

      {expanded !== null && (
        <div
          className={`absolute inset-0 ${tiles[expanded].bg} ${overlayPadding} text-primary-foreground flex flex-col justify-center animate-fade-in ${overlayHeight}`}
        >
          <button
            onClick={() => setExpanded(null)}
            className="absolute top-6 right-6 text-primary-foreground/70 hover:text-primary-foreground transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X size={28} />
          </button>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">{tiles[expanded].title}</h2>
          <p className="text-base md:text-lg opacity-70 mb-6">{tiles[expanded].subtitle}</p>
          <p className="text-base leading-relaxed max-w-2xl opacity-90">
            {tiles[expanded].content}
          </p>
        </div>
      )}
    </section>
  );
};

export default TileGrid;
