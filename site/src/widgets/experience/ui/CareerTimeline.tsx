import { UnstyledButton } from "@mantine/core";
import type { CSSProperties } from "react";
import { techIcon } from "@/shared/ui";
import type { CareerMap } from "../model/careerMap";
import classes from "./CareerTimeline.module.css";

interface CareerTimelineProps {
  map: CareerMap;
  selected: number;
  onSelect: (index: number) => void;
}

/** One row per job; the length of each bar is the time spent there. The whole row can be clicked. */
export function CareerTimeline({ map, selected, onSelect }: CareerTimelineProps) {
  return (
    <div style={{ "--years": map.years.length } as CSSProperties}>
      <div className={classes.years} aria-hidden>
        {map.years.map((year) => <span key={year}>{year}</span>)}
      </div>
      {map.bars.map(({ job, name, left, width, nameSide }, i) => (
        <UnstyledButton
          key={`${name}-${job.dates}`}
          className={classes.row}
          aria-pressed={i === selected}
          aria-label={`${name}, ${job.dates}`}
          onClick={() => onSelect(i)}
          data-testid="career-bar"
        >
          <span className={classes.bar} style={{ left: `${left}%`, width: `${width}%` }}>
            {/* The icons that do not fit are hidden whole; the detail has the full list. */}
            <span className={classes.icons}>
              {job.tech.map((tech) => {
                const found = techIcon(tech);
                return found && <span key={tech} className={classes.icon}><found.icon color={found.color} /></span>;
              })}
            </span>
          </span>
          <span
            className={classes.name}
            data-side={nameSide}
            style={nameSide === "before" ? { left: 0, right: `calc(${100 - left}% + 6px)` } : { left: `calc(${left + width}% + 6px)`, right: 0 }}
          >
            <span>{name}</span>
          </span>
        </UnstyledButton>
      ))}
    </div>
  );
}
