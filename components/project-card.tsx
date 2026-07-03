import Image from "next/image"
import Link from "next/link"
import type { Project } from "@/types"

interface ProjectCardProps {
  project: Project
  index: number // urutan kartu, menentukan offset masonry & priority gambar
}

// Kartu project — dipakai di section home & halaman projects
export default function ProjectCard({ project, index }: ProjectCardProps) {
  const isSvg = project.image.endsWith(".svg")

  return (
    <div
      className={`opacity-container-child group project-card h-fit w-full cursor-pointer ${
        index % 2 === 1 ? "!mt-10 sm:!mt-14" : "sm:even:mt-14"
      }`}
    >
      <Link className="h-fit w-full" href={project.href}>
        {/* Gambar project */}
        <div className="aspect-3/2 w-full overflow-hidden rounded-3xl">
          <Image
            alt={project.title}
            width={1896}
            height={1269}
            className={`aspect-3/2 w-full object-cover transition duration-300 group-hover:scale-[1.015] ${
              isSvg ? "svg-crisp" : ""
            }`}
            src={project.image}
            style={{
              imageRendering: isSvg ? "crisp-edges" : "auto",
            }}
            quality={100}
            priority={index < 2} // 2 kartu pertama dimuat lebih awal
            unoptimized={isSvg} // SVG dilewatkan dari optimasi
            sizes="(max-width: 640px) 100vw, 50vw"
          />
        </div>

        {/* Judul & meta */}
        <div className="!mt-4">
          <h5>{project.title}</h5>
          <div className="flex justify-between">
            <div className="flex flex-wrap gap-2">
              <p className="text-sm text-text-secondary">{project.category}</p>
            </div>
            <p className="text-sm text-text-secondary">{project.year}</p>
          </div>
        </div>
      </Link>
    </div>
  )
}
