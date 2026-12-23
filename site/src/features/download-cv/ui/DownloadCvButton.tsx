import { Button, type ButtonProps } from "@mantine/core";
import { IconDownload } from "@tabler/icons-react";
import { assetUrl } from "@/shared/config";

/** Downloads the Full Stack CV (path comes from profile.json). */
export function DownloadCvButton({ cv, ...props }: ButtonProps & { cv: string }) {
  return (
    <Button component="a" href={assetUrl(cv)} download leftSection={<IconDownload size={17} />} {...props}>
      Download CV
    </Button>
  );
}
