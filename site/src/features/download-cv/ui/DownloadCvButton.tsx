import { Button, type ButtonProps } from "@mantine/core";
import { IconDownload } from "@tabler/icons-react";
import { assetUrl } from "@/shared/config";
import { useTexts } from "@/shared/i18n";

/** Downloads the CV that comes with the profile, so it is always in the language of the site. */
export function DownloadCvButton({ cv, ...props }: ButtonProps & { cv: string }) {
  const texts = useTexts("cv");
  return (
    <Button component="a" href={assetUrl(cv)} download leftSection={<IconDownload size={17} />} {...props}>
      {texts.download}
    </Button>
  );
}
