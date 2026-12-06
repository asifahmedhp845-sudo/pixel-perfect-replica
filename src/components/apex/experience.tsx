import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { heroImage, vehicles, type Vehicle } from "@/lib/vehicles";
import detail from "@/assets/detail.asset.json";
export const detailImage = detail.url;
export function Hero() {
  return (
    <section className="hero">
      <img
        className="hero-image"
        src={heroImage}
        alt="Silver APEX concept supercar beneath a concrete pavilion overlooking mountain scenery"
        fetchPriority="high"
        width={1792}
        height={1008}
      />
      <div className="hero-copy">
        <div className="eyebrow">THE PURSUIT OF EXTRAORDINARY</div>
        <h1>
          <span>BEYOND</span>
          <span>THE LIMITS.</span>
        </h1>
        <p>Engineering excellence. Pure performance.</p>
        <Button variant="premium" asChild>
          <Link to="/collection">
            Explore collection <ArrowUpRight />
          </Link>
        </Button>
      </div>
      <div className="hero-bottom">
        <a href="#collection" className="scroll-cue">
          {" "}
          <ArrowDown size={16} /> DISCOVER MORE
        </a>
        <div className="slide-count">
          <span>01</span>
          <i />
          <span className="text-muted-foreground">APEX CONCEPT SERIES</span>
        </div>
      </div>
    </section>
  );
}
export function VehicleCard({ vehicle, index }: { vehicle: Vehicle; index: number }) {
  return (
    <article className="vehicle-card">
      <Link to="/collection/$slug" params={{ slug: vehicle.slug }} className="vehicle-photo block">
        <img
          src={vehicle.image}
          alt={`${vehicle.color} ${vehicle.name} concept car`}
          width={1536}
          height={1024}
          loading="lazy"
        />
        <span className="vehicle-number">0{index + 1} / APEX</span>
      </Link>
      <div className="vehicle-meta">
        <h3>{vehicle.name}</h3>
        <span className="vehicle-price">{vehicle.price}</span>
      </div>
      <div className="vehicle-category">{vehicle.category}</div>
      <div className="mini-specs">
        <div>
          <strong>{vehicle.hp} hp</strong>
          <small>POWER</small>
        </div>
        <div>
          <strong>{vehicle.acceleration.toFixed(1)} s</strong>
          <small>0–100 KM/H</small>
        </div>
        <div>
          <strong>{vehicle.speed} km/h</strong>
          <small>TOP SPEED</small>
        </div>
      </div>
      <Button variant="editorial" asChild>
        <Link to="/collection/$slug" params={{ slug: vehicle.slug }}>
          Explore vehicle <ArrowUpRight />
        </Link>
      </Button>
    </article>
  );
}
export function Collection() {
  return (
    <section className="section" id="collection">
      <div className="section-heading">
        <div>
          <div className="eyebrow">THE APEX COLLECTION</div>
          <h2>EXCEPTIONAL BY DESIGN.</h2>
        </div>
        <Button variant="editorial" asChild>
          <Link to="/collection">
            View collection <ArrowUpRight />
          </Link>
        </Button>
      </div>
      <div className="vehicle-grid">
        {vehicles.map((v, i) => (
          <VehicleCard vehicle={v} index={i} key={v.slug} />
        ))}
      </div>
      <p className="concept-note">
        Original APEX concepts. Prices in USD and performance specifications are illustrative, not
        production offers.
      </p>
    </section>
  );
}
export function Story() {
  return (
    <section className="story">
      <img
        src={detailImage}
        alt="Silver sculpted bodywork, carbon-fiber diffuser and red taillight"
        width={1792}
        height={1008}
        loading="lazy"
      />
      <div className="story-copy">
        <div className="eyebrow">THE APEX PHILOSOPHY</div>
        <h2>
          NOT JUST BUILT.
          <br />
          OBSESSED OVER.
        </h2>
        <p>
          Every line has a purpose. Every detail, an intention. APEX MOTORS is a vision of
          automotive excellence—where uncompromising performance meets considered design.
        </p>
        <p>For those who see the road not as a destination, but as an invitation.</p>
        <Button variant="editorial" asChild>
          <Link to="/about">
            Discover our story <ArrowUpRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
function Counter({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [number, setNumber] = useState(value);
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          const start = performance.now();
          function tick(now: number) {
            const progress = Math.min((now - start) / 1000, 1);
            setNumber(value * (1 - Math.pow(1 - progress, 3)));
            if (progress < 1) frame = requestAnimationFrame(tick);
          }
          frame = requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return <span ref={ref}>{number.toFixed(decimals)}</span>;
}
export function Performance({ vehicle = vehicles[1] }: { vehicle?: Vehicle }) {
  return (
    <section className="section performance">
      <div className="eyebrow">PERFORMANCE WITHOUT COMPROMISE</div>
      <h2>NUMBERS THAT SPEAK. A FEELING THAT STAYS.</h2>
      <p className="section-subtitle mx-auto">
        {vehicle.name}. A concept engineered around one thing: the connection between driver and
        machine.
      </p>
      <div className="stats">
        <div className="stat">
          <div className="stat-value">
            <Counter value={vehicle.hp} />
            <span>hp</span>
          </div>
          <div className="stat-label">MAXIMUM POWER</div>
        </div>
        <div className="stat">
          <div className="stat-value">
            <Counter value={vehicle.acceleration} decimals={1} />
            <span>s</span>
          </div>
          <div className="stat-label">0–100 KM/H</div>
        </div>
        <div className="stat">
          <div className="stat-value">
            <Counter value={vehicle.speed} />
            <span>km/h</span>
          </div>
          <div className="stat-label">TOP SPEED</div>
        </div>
      </div>
      <Button variant="silver" asChild>
        <Link to="/performance">
          Discover performance <ArrowUpRight />
        </Link>
      </Button>
      <p className="concept-note">Illustrative concept specifications.</p>
    </section>
  );
}
const gallery = [
  { image: heroImage, title: "The pursuit of extraordinary" },
  { image: detailImage, title: "Precision in every detail" },
  ...vehicles.map((v) => ({ image: v.image, title: v.name })),
];
export function Gallery({ full = false }: { full?: boolean }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const current = gallery[index];
  function move(direction: number) {
    setIndex((i) => (i + direction + gallery.length) % gallery.length);
  }
  return (
    <section className="section">
      <div className="section-heading">
        <div>
          <div className="eyebrow">A DIFFERENT PERSPECTIVE</div>
          <h2>PERFORMANCE. IN EVERY FRAME.</h2>
        </div>
        {!full && (
          <Button variant="editorial" asChild>
            <Link to="/gallery">
              Explore gallery <ArrowUpRight />
            </Link>
          </Button>
        )}
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <div className="gallery-grid">
          {(full ? gallery : gallery.slice(0, 3)).map((item, i) => (
            <DialogTrigger key={item.title} asChild>
              <Button
                className="gallery-tile"
                variant="ghost"
                aria-label={`View ${item.title}`}
                onClick={() => setIndex(i)}
              >
                <img src={item.image} alt={item.title} width={1536} height={1024} loading="lazy" />
                <span>
                  <Maximize2 size={16} />
                </span>
              </Button>
            </DialogTrigger>
          ))}
        </div>
        <DialogContent
          className="gallery-dialog"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") move(-1);
            if (e.key === "ArrowRight") move(1);
          }}
        >
          <DialogTitle>{current?.title}</DialogTitle>
          <DialogDescription className="sr-only">
            APEX MOTORS automotive concept photography.
          </DialogDescription>
          <img src={current?.image} alt={current?.title} />
          <div className="lightbox-caption">
            <span className="text-xs text-muted-foreground">
              {index + 1} / {gallery.length}
            </span>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                aria-label="Previous image"
                title="Previous image"
                onClick={() => move(-1)}
              >
                <ChevronLeft />
              </Button>
              <Button
                variant="outline"
                size="icon"
                aria-label="Next image"
                title="Next image"
                onClick={() => move(1)}
              >
                <ChevronRight />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
export function PageIntro({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <div className="page-intro">
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      <p>{text}</p>
    </div>
  );
}
