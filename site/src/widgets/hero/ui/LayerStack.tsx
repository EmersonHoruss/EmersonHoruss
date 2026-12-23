import type { ReactNode } from "react";
import type { HeroLayer, LayerId } from "@/entities/profile";
import classes from "./LayerStack.module.css";

type PlateId = Exclude<LayerId, "ai" | "cloud">;

const PLATES: { id: PlateId; y: number }[] = [
  { id: "interface", y: 196 },
  { id: "api", y: 290 },
  { id: "data", y: 384 },
];
const CENTER = 180;
const HALF_WIDTH = 160;
const HALF_HEIGHT = 54;
const THICKNESS = 13;
const PIPE_RADIUS = 22;
const PIPES_TOP = 98;
const PIPES = [
  { id: "ai", x: 112 },
  { id: "cloud", x: 248 },
] as const;

const NODES = [[-30, -30], [30, -30], [-30, 30], [30, 30], [-36, 0], [36, 0]];

const PLATE_ART: Record<PlateId, ReactNode> = {
  interface: (
    <>
      <rect x={-38} y={-38} width={76} height={14} rx={4} />
      <rect x={-38} y={-18} width={46} height={56} rx={4} />
      <rect x={14} y={-18} width={24} height={25} rx={4} />
      <rect x={14} y={13} width={24} height={25} rx={4} />
    </>
  ),
  api: <text y={17} textAnchor="middle" fontSize={54} fontWeight={700}>{"{ }"}</text>,
  data: (
    <>
      <rect x={-38} y={-38} width={76} height={15} rx={3} />
      {[-18, 1, 20].map((y) => [-38, -11, 16].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width={22} height={14} rx={3} opacity={0.8} />))}
    </>
  ),
};

function Plate({ id, y }: { id: PlateId; y: number }) {
  const outline = `M${CENTER} ${y - HALF_HEIGHT}L${CENTER + HALF_WIDTH} ${y}L${CENTER} ${y + HALF_HEIGHT}L${CENTER - HALF_WIDTH} ${y}Z`;
  const sx = HALF_WIDTH / 100;
  const sy = HALF_HEIGHT / 100;
  return (
    <>
      <path d={outline} className={classes.edge} transform={`translate(0 ${THICKNESS})`} />
      <path d={outline} className={classes.face} />
      <g transform={`matrix(${sx} ${sy} ${-sx} ${sy} ${CENTER} ${y})`} fill="#fff">{PLATE_ART[id]}</g>
    </>
  );
}

function PipeSegment({ id, x, from, to }: { id: LayerId; x: number; from: number; to: number }) {
  const flow = id === "ai" ? `M${x} ${from}V${to + 4}` : `M${x} ${to + 4}V${from}`;
  return (
    <>
      <path d={`M${x - PIPE_RADIUS} ${from}V${to}A${PIPE_RADIUS} 9 0 0 0 ${x + PIPE_RADIUS} ${to}V${from}Z`} className={classes.pipe} />
      <path d={flow} className={classes.flow} />
    </>
  );
}

interface LayerStackProps {
  layers: HeroLayer[];
  active: LayerId;
  highlighted: LayerId | null;
  onHighlight: (id: LayerId | null) => void;
  caption: string;
}

export function LayerStack({ layers, active, highlighted, onHighlight, caption }: LayerStackProps) {
  const layer = (id: LayerId) => layers.find((l) => l.id === id);
  const part = (id: LayerId) => ({
    className: classes.part,
    "data-layer": id,
    "data-active": id === active || undefined,
    "data-dimmed": (highlighted !== null && highlighted !== id) || undefined,
    onMouseEnter: () => onHighlight(id),
  });

  return (
    <div className={classes.figure}>
      <svg viewBox="0 -4 575 504" className={classes.stack} aria-hidden="true" onMouseLeave={() => onHighlight(null)}>
        <g {...part("ai")}>
          <path d="M90 392H180V496C124 496 90 476 90 392Z" className={classes.pipe} />
          <path d="M180 40C146 40 112 34 112 100" className={classes.bend} />
          <path d="M180 40C146 40 112 34 112 100" className={classes.flow} />
        </g>
        <g {...part("cloud")}>
          <path d="M270 392H180V496C236 496 270 476 270 392Z" className={classes.pipe} />
          <path d="M248 100C248 34 214 40 180 40" className={classes.bend} />
          <path d="M248 100C248 34 214 40 180 40" className={classes.flow} />
        </g>

        {PLATES.map(({ id, y }, i) => (
          <g key={id}>
            <g {...part(id)}>
              <g className={classes.shift}>
                <Plate id={id} y={y} />
                <path d={`M354 ${y}H374`} className={classes.leader} />
                <text x={384} y={y - 2} className={classes.name}>{layer(id)?.name}</text>
                <text x={384} y={y + 20} className={classes.purpose}>{layer(id)?.purpose}</text>
              </g>
            </g>
            {PIPES.map((pipe) => (
              <g key={pipe.id} {...part(pipe.id)}>
                <PipeSegment id={pipe.id} x={pipe.x} from={i === 0 ? PIPES_TOP : PLATES[i - 1].y + THICKNESS} to={y} />
              </g>
            ))}
          </g>
        )).reverse()}

        <g {...part("ai")}>
          <circle cx={112} cy={84} r={34} className={classes.knob} />
          <g transform="translate(112 84) scale(0.55)" className={classes.network}>
            {NODES.map(([x, y]) => <path key={`${x},${y}`} d={`M0 0L${x} ${y}`} />)}
            {NODES.map(([x, y]) => <circle key={`${x},${y}`} cx={x} cy={y} r={7} />)}
            <circle r={12} />
          </g>
          <text x={68} y={91} textAnchor="end" className={classes.name}>{layer("ai")?.name}</text>
        </g>
        <g {...part("cloud")}>
          <circle cx={248} cy={84} r={34} className={classes.knob} />
          <path d="M-24 22C-44 22-44-6-26-8C-24-30 8-34 14-14C38-18 44 22 22 22Z" fill="#fff" transform="translate(248 86) scale(0.58)" />
          <text x={292} y={91} className={classes.name}>{layer("cloud")?.name}</text>
        </g>
      </svg>
      <p className={classes.caption}>{caption}</p>
    </div>
  );
}
