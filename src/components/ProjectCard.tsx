import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({ project }: any) {
  return (
    <Link href={`/projects/${project.slug}`}>
      <div className="bg-gray-900 rounded-xl overflow-hidden hover:scale-105 transition cursor-pointer">
        
        <div className="relative w-full h-48">
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover"
          />
        </div>

        <div className="p-4 space-y-2">
          <h3 className="text-xl font-semibold">{project.name}</h3>
          <p className="text-gray-400 text-sm">{project.description}</p>
        </div>

      </div>
    </Link>
  );
}