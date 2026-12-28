import { UnstyledButton, type UnstyledButtonProps } from "@mantine/core";
import type { ComponentPropsWithoutRef } from "react";
import classes from "./OptionButton.module.css";

interface OptionButtonProps extends UnstyledButtonProps, Omit<ComponentPropsWithoutRef<"button">, keyof UnstyledButtonProps> {
  selected: boolean;
}

/** One of several choices (a project, a reason to write…): the only look the site gives to "pick one". */
export const OptionButton = ({ selected, className = "", ...props }: OptionButtonProps) => (
  <UnstyledButton className={`${classes.option} ${className}`} aria-pressed={selected} {...props} />
);
