import { Button, Container } from "@mantine/core";
import { IconMail } from "@tabler/icons-react";
import { useState } from "react";
import { SocialLinks, type LayerId, type Profile } from "@/entities/profile";
import { DownloadCvButton } from "@/features/download-cv";
import { useTexts } from "@/shared/i18n";
import { AiJourney } from "./AiJourney";
import { LayerStack } from "./LayerStack";
import classes from "./Hero.module.css";

export function Hero({ profile }: { profile: Profile }) {
  const { hero, links, cv } = profile;
  const texts = useTexts("hero");
  const [active, setActive] = useState<LayerId>(hero.layers[0].id);
  const [highlighted, setHighlighted] = useState<LayerId | null>(null);

  const highlight = (id: LayerId | null) => {
    setHighlighted(id);
    if (id) setActive(id);
  };

  return (
    <section id="top" className={classes.hero}>
      <Container size="lg">
        <div className={classes.columns}>
          <div>
            <p className={classes.name}>{profile.name}</p>
            <p className={classes.who}>{hero.role}</p>
            <h1 className={classes.title}>{hero.title.map((line) => <span key={line}>{line}</span>)}</h1>
            <ul className={classes.layers} aria-label={texts.layers}>
              {hero.layers.map((layer) => (
                <li key={layer.id}>
                  <button
                    type="button"
                    className={classes.layer}
                    data-layer={layer.id}
                    aria-pressed={layer.id === active}
                    onMouseEnter={() => highlight(layer.id)}
                    onMouseLeave={() => highlight(null)}
                    onFocus={() => highlight(layer.id)}
                    onBlur={() => highlight(null)}
                    onClick={() => highlight(layer.id)}
                  >
                    <i aria-hidden="true" />
                    <b>{layer.name}</b>
                    <span>{layer.detail}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className={classes.actions}>
              <Button component="a" href={`mailto:${links.email}`} size="md" leftSection={<IconMail size={18} />}>
                {texts.email}
              </Button>
              <DownloadCvButton cv={cv} size="md" variant="default" />
              <SocialLinks links={links} />
            </div>
          </div>
          <LayerStack layers={hero.layers} active={active} highlighted={highlighted} onHighlight={highlight} caption={hero.stackCaption} />
        </div>
        <AiJourney steps={hero.aiJourney} />
      </Container>
    </section>
  );
}
