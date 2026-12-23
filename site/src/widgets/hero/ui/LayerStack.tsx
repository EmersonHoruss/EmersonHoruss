import type { CSSProperties } from "react";
import type { HeroLayer, LayerId } from "@/entities/profile";
import classes from "./LayerStack.module.css";

const TILES: Record<Exclude<LayerId, "ai">, number> = { interface: 6, api: 6, data: 24, cloud: 9 };

const NODES = [[30, 40], [30, 120], [30, 200], [120, 75], [120, 165], [210, 40], [210, 120], [210, 200]];
const LINKS = [[0, 3], [1, 3], [1, 4], [2, 4], [0, 4], [2, 3], [3, 5], [3, 6], [4, 6], [4, 7], [3, 7], [4, 5]];

function Network() {
  return (
    <svg viewBox="0 0 240 240" className={classes.network}>
      {LINKS.map(([a, b], i) => (
        <line key={`${a}-${b}`} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} style={{ animationDelay: `${i * -0.35}s` }} />
      ))}
      {NODES.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={x === 120 ? 20 : 14} />)}
    </svg>
  );
}

export function LayerStack({ layers, active }: { layers: HeroLayer[]; active: LayerId }) {
  const middle = (layers.length - 1) / 2;
  return (
    <div className={classes.scene} aria-hidden="true">
      <div className={classes.stack}>
        {[...layers].reverse().map(({ id }) => (
          <div
            key={id}
            className={classes.plate}
            data-layer={id}
            data-active={id === active || undefined}
            style={{ "--level": middle - layers.findIndex((l) => l.id === id) } as CSSProperties}
          >
            {id === "ai" ? <Network /> : Array.from({ length: TILES[id] }, (_, i) => <s key={i} />)}
          </div>
        ))}
      </div>
    </div>
  );
}
