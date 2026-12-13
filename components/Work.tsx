"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import { personalInfo, projects, type ProjectItem } from "@/data/portfolio";

function ProjectPreview({ project }: { project: ProjectItem }) {
  if (project.mobile && project.images.length >= 2 && project.id === "weather-app") {
    return (
      <div className="flex h-full w-full items-center justify-center gap-4 bg-[#f5ee84] px-6 py-5">
        <div className="relative h-full w-[42%] max-w-[175px] overflow-hidden rounded-[14px] border-2 border-[#474306]/25 bg-[#fbf8cc] shadow-sm">
          <Image
            src={project.images[0]}
            alt="Weather App current forecast screen"
            fill
            loading="eager"
            sizes="200px"
            className="object-cover object-top"
          />
        </div>
        <div className="relative h-full w-[42%] max-w-[175px] overflow-hidden rounded-[14px] border-2 border-[#474306]/25 bg-[#fbf8cc] shadow-sm">
          <Image
            src={project.images[1]}
            alt="Weather App 5-day forecast screen"
            fill
            loading="eager"
            sizes="200px"
            className="object-cover object-top"
          />
        </div>
      </div>
    );
  }

  if (project.mobile && project.images.length > 0) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#f5ee84] px-6 py-5">
        <div className="relative h-full w-[46%] max-w-[185px] overflow-hidden rounded-[16px] border-2 border-[#474306]/25 bg-[#11181c] shadow-sm">
          <Image
            src={project.images[0]}
            alt={`${project.title} screen`}
            fill
            loading="eager"
            sizes="220px"
            className="object-cover object-center"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-[#f5ee84] p-5 sm:p-7">
      <div className="relative h-full w-full overflow-hidden rounded-[12px] border-2 border-[#474306]/25 bg-white shadow-sm">
        <Image
          src={project.images[0]}
          alt={`${project.title} screenshot`}
          fill
          loading="eager"
          sizes="(max-width: 768px) 100vw, 520px"
          className="object-contain object-center"
        />
      </div>
    </div>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem;
  onClose: () => void;
}) {
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const hasImages = project.images.length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#03045e]/55 p-4 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-[760px] overflow-y-auto rounded-[8px] border border-[#474306] bg-[#fbf8cc] p-6 text-[#03045e] shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-5 top-5 rounded-[6px] border border-[#474306]/40 bg-[#f5ee84] p-2 text-[#474306] transition-colors hover:bg-[#474306] hover:text-[#fbf8cc]"
        >
          <X size={20} />
        </button>

        <p className="pr-12 text-[14px] italic text-[#474306]">{project.meta}</p>
        <h3
          id="project-modal-title"
          className="mt-1 pr-12 text-[28px] font-extrabold leading-tight text-[#03045e] sm:text-[34px]"
        >
          {project.title}
        </h3>

        <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-[#474306]/25 bg-[#f5ee84]">
          {hasImages ? (
            <>
              <Image
                src={project.images[imageIndex]}
                alt={`${project.title} preview ${imageIndex + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 760px"
                className="bg-[#f5ee84] object-contain"
              />
              {project.images.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous screenshot"
                    onClick={() =>
                      setImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-[#474306] bg-[#fbf8cc]/90 p-2 text-[#03045e] transition-colors hover:bg-[#474306] hover:text-[#fbf8cc]"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next screenshot"
                    onClick={() => setImageIndex((prev) => (prev + 1) % project.images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-[#474306] bg-[#fbf8cc]/90 p-2 text-[#03045e] transition-colors hover:bg-[#474306] hover:text-[#fbf8cc]"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </>
          ) : (
            <ProjectPreview project={project} />
          )}
        </div>

        <p className="mt-6 text-[17px] leading-[30px] text-[#03045e] sm:text-[18px] sm:leading-[32px]">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-[4px] border border-[#474306]/40 bg-[#f5ee84] px-3 py-1 text-[13px] font-medium text-[#474306]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#474306]/20 pt-5">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[6px] border border-[#474306] bg-[#f5ee84] px-5 py-2.5 text-[15px] font-medium text-[#474306] transition-colors hover:bg-[#474306] hover:text-[#fbf8cc]"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.57 7.18 9.96.52.1.72-.23.72-.5v-1.76c-2.92.63-3.54-1.41-3.54-1.41-.48-1.21-1.17-1.53-1.17-1.53-.95-.65.07-.64.07-.64 1.05.08 1.61 1.08 1.61 1.08.94 1.6 2.46 1.14 3.06.87.1-.68.37-1.14.67-1.4-2.33-.26-4.78-1.17-4.78-5.19 0-1.15.41-2.09 1.08-2.82-.11-.26-.47-1.33.1-2.78 0 0 .88-.28 2.89 1.08a10.02 10.02 0 0 1 5.26 0c2.01-1.36 2.89-1.08 2.89-1.08.57 1.45.21 2.52.1 2.78.67.73 1.08 1.67 1.08 2.82 0 4.03-2.46 4.92-4.8 5.18.38.33.72.97.72 1.96v2.9c0 .28.19.61.72.5A10.5 10.5 0 0 0 22.5 12c0-5.8-4.7-10.5-10.5-10.5Z" />
            </svg>
            View on GitHub
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[6px] border border-[#03045e] bg-[#03045e] px-5 py-2.5 text-[15px] font-medium text-[#fbf8cc] transition-opacity hover:opacity-90"
            >
              <ExternalLink size={17} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="work" className="w-full">
      <div className="mx-auto max-w-[1440px] px-6 pt-28 sm:px-10 sm:pt-36 lg:px-14 lg:pt-[190px] xl:px-[97px] xl:pt-[210px]">
        <h2 className="text-[64px] font-extrabold leading-[1.16] text-[#f7f197] sm:text-[84px] lg:text-[100px] lg:leading-[116px]">
          work.
        </h2>

        <p className="mt-6 max-w-[900px] text-[18px] font-normal leading-[1.75] text-[#03045e] sm:mt-[32px] sm:text-[24px] sm:leading-[44px]">
          {personalInfo.workIntro}
        </p>

        {/* 2-Column Project Grid matching Figma 560px cards & 120px column gap */}
        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:mt-[124px] lg:gap-x-[80px] xl:gap-x-[120px] xl:gap-y-[84px]">
          {projects.map((project) => (
            <article key={project.id} className="flex flex-col">
              {/* Card Image / Interactive Figma Rectangle 8 */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`View details for ${project.title}`}
                className="group relative aspect-[560/400] w-full cursor-pointer overflow-hidden bg-[#f5ee84] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#03045e]"
              >
                <ProjectPreview project={project} />

                {/* Figma Variant2 Hover Overlay (#474306 with #FBF8CC 40px SemiBold centered title) */}
                <div className="absolute inset-0 flex items-center justify-center bg-[#474306] px-8 opacity-0 transition-opacity duration-150 ease-in group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="text-center text-[28px] font-semibold leading-[1.25] text-[#fbf8cc] sm:text-[36px] xl:text-[40px] xl:leading-[50px]">
                    {project.title}
                  </span>
                </div>
              </button>

              {/* Card Text Metadata matching Figma */}
              <p className="mt-3 text-[15px] italic leading-[32px] text-[#03045e] sm:leading-[44px]">
                {project.meta}
              </p>

              <h3 className="text-[22px] font-semibold leading-[36px] text-[#03045e] sm:text-[24px] sm:leading-[44px]">
                {project.title}
              </h3>

              <p className="mt-1 text-[17px] font-normal leading-[29px] text-[#03045e] sm:text-[18px] sm:leading-[32px]">
                {project.description}
              </p>

              {/* Direct Working Project Links */}
              <div className="mt-3 flex flex-wrap items-center gap-5 text-[15px] font-medium text-[#03045e]">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 underline underline-offset-4 transition-opacity hover:opacity-70"
                >
                  GitHub
                  <ExternalLink size={14} aria-hidden="true" />
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 underline underline-offset-4 transition-opacity hover:opacity-70"
                  >
                    Live Demo
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="cursor-pointer underline underline-offset-4 transition-opacity hover:opacity-70"
                >
                  Details
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
