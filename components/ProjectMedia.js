import Image from "next/image";
import Cover from "./Cover";

// Uploaded image if there is one, otherwise the generated cover.
export default function ProjectMedia({ project, index = 0, sizes = "(max-width: 860px) 100vw, 50vw", priority = false }) {
  if (project.thumbnail) {
    return <Image src={project.thumbnail} alt={`${project.title} preview`} fill sizes={sizes} priority={priority} />;
  }
  return <Cover project={project} index={index} />;
}
