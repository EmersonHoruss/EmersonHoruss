import { Fragment, type ReactNode } from "react";
import classes from "./Hero.module.css";

export interface TerminalField {
  key: string;
  /** Rendered as a string literal, an array of string literals, or a keyword (true/false). */
  value: string | string[] | boolean;
}

const str = (v: string) => <span className={classes.tString}>"{v}"</span>;

function renderValue(value: TerminalField["value"]): ReactNode {
  if (typeof value === "boolean") return <span className={classes.tKeyword}>{String(value)}</span>;
  if (Array.isArray(value))
    return (
      <>
        [{value.map((v, i) => <Fragment key={v}>{i > 0 && ", "}{str(v)}</Fragment>)}]
      </>
    );
  return str(value);
}

/** A decorative code window describing the profile as an object literal. */
export function TerminalCard({ variable, fields, comment }: { variable: string; fields: TerminalField[]; comment?: string }) {
  return (
    <div className={classes.terminal} aria-hidden="true">
      <div className={classes.terminalBar}>
        <i /><i /><i />
        <span>profile.ts</span>
      </div>
      <pre className={classes.terminalCode}>
        <span className={classes.tKeyword}>const</span> <span className={classes.tName}>{variable}</span> = {"{\n"}
        {fields.map((f) => (
          <Fragment key={f.key}>
            {"  "}{f.key}: {renderValue(f.value)},{"\n"}
          </Fragment>
        ))}
        {"};\n"}
        {comment && <>{"\n"}<span className={classes.tComment}>// {comment}</span></>}
      </pre>
    </div>
  );
}
