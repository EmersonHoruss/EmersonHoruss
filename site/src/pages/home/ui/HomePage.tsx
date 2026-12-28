import { Center, Container, Loader, Skeleton, Text } from "@mantine/core";
import { lazy, Suspense } from "react";
import { useProfile } from "@/entities/profile";
import { useScrollToHash } from "@/shared/lib";
import { About } from "@/widgets/about";
import { Education } from "@/widgets/education";
import { ExperienceTimeline } from "@/widgets/experience";
import { Footer } from "@/widgets/footer";
import { Header } from "@/widgets/header";
import { Hero } from "@/widgets/hero";
import { ProjectsShowcase } from "@/widgets/projects-showcase";

// Charts are the heaviest dependency: load the stats section in its own chunk.
const GithubStats = lazy(() => import("@/widgets/github-stats").then((m) => ({ default: m.GithubStats })));

export function HomePage() {
  const profile = useProfile();
  useScrollToHash(profile.status === "success");

  if (profile.status === "loading")
    return (
      <Center h="100vh">
        <Loader type="dots" aria-label="Loading" />
      </Center>
    );

  if (profile.status === "error")
    return (
      <Center h="100vh" p="md">
        <Text c="var(--app-muted)">Couldn't load the portfolio. Please refresh the page.</Text>
      </Center>
    );

  const p = profile.data;
  return (
    <>
      <Header cv={p.cv} />
      <main id="main">
        <Hero profile={p} />
        <About profile={p} />
        <ProjectsShowcase projects={p.projects} />
        <Suspense fallback={<Container size="lg" py={64}><Skeleton h={480} radius="lg" /></Container>}>
          <GithubStats />
        </Suspense>
        <ExperienceTimeline jobs={p.experience} />
        <Education schools={p.education} certifications={p.certifications} />
      </main>
      <Footer links={p.links} interests={p.interests} />
    </>
  );
}
