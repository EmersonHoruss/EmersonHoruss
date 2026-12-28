import { Center, Container, Loader, Skeleton, Text } from "@mantine/core";
import { lazy, Suspense, useEffect, useRef } from "react";
import { useProfile } from "@/entities/profile";
import { useTexts } from "@/shared/i18n";
import { useScrollToHash } from "@/shared/lib";
import { About } from "@/widgets/about";
import { Contact } from "@/widgets/contact";
import { Education } from "@/widgets/education";
import { ExperienceTimeline } from "@/widgets/experience";
import { Footer } from "@/widgets/footer";
import { BottomNav, Header } from "@/widgets/header";
import { Hero } from "@/widgets/hero";
import { ProjectsShowcase } from "@/widgets/projects-showcase";
import classes from "./HomePage.module.css";

// Charts are the heaviest dependency: load the stats section in its own chunk.
const GithubStats = lazy(() => import("@/widgets/github-stats").then((m) => ({ default: m.GithubStats })));

export function HomePage() {
  const profile = useProfile();
  const texts = useTexts("home");
  useEffect(() => {
    document.title = texts.documentTitle;
  }, [texts]);
  const ready = profile.status === "success";
  const content = useRef<HTMLDivElement>(null);
  const main = useRef<HTMLElement>(null);
  useScrollToHash(ready, main);
  useEffect(() => {
    if (ready) content.current?.focus({ preventScroll: true }); // the arrow and page keys scroll right away
  }, [ready]);

  if (profile.status === "loading")
    return (
      <Center h="100vh">
        <Loader type="dots" aria-label={texts.loading} />
      </Center>
    );

  if (profile.status === "error")
    return (
      <Center h="100vh" p="md">
        <Text c="var(--app-muted)">{texts.error}</Text>
      </Center>
    );

  const p = profile.data;
  return (
    <div className={classes.page}>
      <Header cv={p.cv} />
      <div ref={content} className={classes.content} tabIndex={-1} data-testid="content">
        <main id="main" ref={main}>
          <Hero profile={p} />
          <About profile={p} />
          <ProjectsShowcase projects={p.projects} />
          <Suspense fallback={<Container size="lg" py={64}><Skeleton h={480} radius="lg" /></Container>}>
            <GithubStats />
          </Suspense>
          <ExperienceTimeline jobs={p.experience} />
          <Education schools={p.education} certifications={p.certifications} />
          <Contact links={p.links} />
        </main>
        <Footer interests={p.interests} />
      </div>
      <BottomNav />
    </div>
  );
}
