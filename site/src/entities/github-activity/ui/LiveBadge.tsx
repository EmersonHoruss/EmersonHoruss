import { Badge } from "@mantine/core";
import classes from "./LiveBadge.module.css";

export function LiveBadge() {
  return (
    <Badge variant="outline" color="green" size="md" leftSection={<span className={classes.dot} />} className={classes.badge}>
      Live
    </Badge>
  );
}
