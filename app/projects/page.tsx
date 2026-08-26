"use client";

import { useRouter } from "next/navigation";
import { projectStyles as s } from "@/public/dummyStyles";
import { projects, Project } from "@/lib/projects.data";
import GitHubActivity from "@/app/component/github/GitHubActivity";

const TitleComponent = ({
  title,
  avatar,
}: {
  title: string;
  avatar: string;
}) => (
  <div className={s.titleComponentContainer}>
    <img
      src={avatar}
      height={20}
      width={20}
      alt={title}
      className={s.titleComponentAvatar}
    />

    <p className={s.titleComponentText}>
      {title}
    </p>
  </div>
);

export default function ProjectsPage() {
  return (
    <div className={s.pageContainer}>
      <div className={s.innerContainer}>

        {/* Header */}
        <div className={s.header}>
          <h1 className={s.pageTitle}>
            My Projects
          </h1>

          <p className={s.pageSubtitle}>
            Playground — Small MVPs to production apps
          </p>
        </div>

        {/* Projects */}
        <div className={s.projectsGrid}>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>

        {/* GitHub Activity */}
        <section className="mt-24 w-full">
          <GitHubActivity />
        </section>

      </div>
    </div>
  );
}

function ProjectCard({
  project,
}: {
  project: Project;
}) {
  const router = useRouter();

  return (
    <div
      className={s.projectCard}
      onClick={() => {
        router.push(`/projects/${project.slug}`);
      }}
    >
      {/* Project Image */}
      <div className={s.imageContainer}>
        <img
          src={project.image}
          alt={project.title}
          className={s.projectImage}
        />
      </div>

      {/* Project Information */}
      <div className="flex flex-1 flex-col p-4">

        <TitleComponent
          title={project.author}
          avatar={project.authorAvatar}
        />

        <h2 className={s.projectTitle}>
          {project.title}
        </h2>

        <p className={s.projectDescription}>
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={s.projectImage}
            >
              {tag}
            </span>
          ))}
        </div>

      </div>
    </div>
  );
}