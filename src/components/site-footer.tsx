import { PROJECTS } from "@/features/portfolio/data/projects";
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links";
import { USER } from "@/features/portfolio/data/user";

import { Icons } from "./icons";

export function SiteFooter() {
  const footerProjects = PROJECTS.slice(0, 4);
  const currentYear = new Date().getFullYear();

  const github = SOCIAL_LINKS.find((s) =>
    s.title.toLowerCase().includes("github")
  );
  const linkedin = SOCIAL_LINKS.find((s) =>
    s.title.toLowerCase().includes("linkedin")
  );
  const youtube = SOCIAL_LINKS.find((s) =>
    s.title.toLowerCase().includes("youtube")
  );

  return (
    <footer className="max-w-screen overflow-x-hidden px-2">
      <div className="screen-line-before mx-auto border-x border-edge pt-16 pb-12 md:max-w-3xl">
        <div className="flex flex-col items-center px-4 text-center">
          {/* Projects & Platforms */}
          <div className="mb-10">
            <h3 className="mb-4 font-mono text-[10px] tracking-[0.2em] text-muted-foreground/70 uppercase">
              My Projects & Platforms
            </h3>
            <div className="flex flex-wrap justify-center gap-x-3 gap-y-2 text-sm font-medium">
              {footerProjects.map((project, index) => (
                <div key={project.id} className="flex items-center">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 transition-colors hover:text-muted-foreground"
                  >
                    {project.title.split(" – ")[0]}
                  </a>
                  {index < footerProjects.length - 1 && (
                    <span className="ml-3 text-muted-foreground/30">•</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div className="mb-12 flex flex-wrap justify-center gap-x-8 gap-y-4">
            {youtube && (
              <a
                href={youtube.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Icons.youtube className="size-4" />
                <span>YouTube</span>
              </a>
            )}
            {linkedin && (
              <a
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Icons.linkedin className="size-4" />
                <span>LinkedIn</span>
              </a>
            )}
            {github && (
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Icons.github className="size-4" />
                <span>GitHub</span>
              </a>
            )}
          </div>

          {/* Tagline */}
          <p className="mb-2 font-mono text-sm text-muted-foreground">
            Building tech, teaching devs, monetizing skills
          </p>

          {/* Built by */}
          <p className="mb-12 font-mono text-sm text-muted-foreground">
            Built by{" "}
            <a
              href={linkedin?.href || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 transition-colors hover:text-foreground"
            >
              {USER.displayName}
            </a>
          </p>

          {/* Copyright & Last Updated */}
          <div className="flex flex-wrap justify-center gap-x-2 font-mono text-[10px] tracking-tight text-muted-foreground/50 uppercase">
            <span>
              © {currentYear} {USER.displayName.toUpperCase()}
            </span>
            <span>•</span>
            <span>Last updated: January 20, 2026</span>
          </div>
        </div>
      </div>
      <div className="pb-[env(safe-area-inset-bottom,0px)]">
        <div className="flex h-2" />
      </div>
    </footer>
  );
}
