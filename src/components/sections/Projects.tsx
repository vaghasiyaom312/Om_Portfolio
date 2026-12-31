"use client";

import StretchTitle from "@/components/motion/StretchTitle";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import { useI18n } from "@/i18n/I18nProvider";

export default function Projects() {
  const { t } = useI18n();
  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-paper pb-12 pt-12">
      <div className="shell overflow-x-clip pb-12 md:pb-20">
        <StretchTitle id="projects-title">{t.projects.title}</StretchTitle>
        <p className="mt-8 max-w-[60ch] text-lg">{t.projects.description}</p>
      </div>
      <FeaturedProjects />
    </section>
  );
}
