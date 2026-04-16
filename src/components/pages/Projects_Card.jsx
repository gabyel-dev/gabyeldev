import "../css/base.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faReact,
  faNode,
  faCss3Alt,
  faJs,
  faHtml5,
  faPython,
} from "@fortawesome/free-brands-svg-icons";
import {
  faDatabase,
  faCloud,
  faCode,
  faLock,
} from "@fortawesome/free-solid-svg-icons";

const techIcons = {
  React: { icon: faReact, color: "#61DAFB" },
  CSS: { icon: faCss3Alt, color: "#1572B6" },
  JavaScript: { icon: faJs, color: "#F7DF1E" },
  "Node.js": { icon: faNode, color: "#339933" },
  MongoDB: { icon: faDatabase, color: "#47A248" },
  Supabase: {
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg",
  },
  Express: { icon: faCode, color: "#374151" },
  API: { icon: faCloud, color: "#6A98F0" },
  "Material UI": { icon: faCode, color: "#007FFF" },
  HTML: { icon: faHtml5, color: "#E34F26" },
  Python: { icon: faPython, color: "#3776AB" },
  Tailwind: { icon: faCss3Alt, color: "#06B6D4" },
};

export default function ProjCard({
  title,
  description,
  link,
  lang1,
  lang2,
  lang3,
  image,
  confidential,
}) {
  const stack = [lang1, lang2, lang3].filter(Boolean);

  return (
    <article className="karla text-[var(--black)] mx-auto flex w-full max-w-6xl flex-col gap-6 rounded-2xl bg-white p-4 shadow-black/7 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-5 lg:flex-row lg:items-center">
      <div className="relative w-full lg:w-[46%] lg:max-w-[480px] lg:flex-shrink-0">
        <div className="mt-7 flex h-[210px] items-end justify-center sm:h-[245px]">
          <div className="w-[84%]">
            <div className="flex items-center gap-1.5 rounded-t-xl bg-slate-800 px-3 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>

            <div className="rounded-b-xl border border-slate-800 bg-slate-900 p-1.5 shadow-xl">
              <div className="aspect-[16/10] overflow-hidden rounded-md bg-white">
                <img
                  src={image}
                  alt={`${title} desktop preview`}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            <div className="mx-auto h-2 w-20 rounded-b-full bg-slate-300" />
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 lg:px-2">
        <h2 className="mont text-2xl font-black leading-tight text-[var(--blue)] sm:text-3xl">
          {title}
        </h2>

        <p className="mt-3 text-base leading-relaxed text-slate-700 sm:text-lg">
          {description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {stack.map((tech) => {
            const techData = techIcons[tech] || {
              icon: faCode,
              color: "#6A98F0",
            };

            return (
              <span
                key={tech}
                className="inline-flex items-center gap-2 rounded-full bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 ring-1 ring-slate-200"
              >
                {techData.logo ? (
                  <img
                    src={techData.logo}
                    alt={`${tech} logo`}
                    className="h-4 w-4 object-contain"
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={techData.icon}
                    className="text-sm"
                    style={{ color: techData.color }}
                  />
                )}
                {tech}
              </span>
            );
          })}
        </div>

        <div className="mt-6">
          {confidential ? (
            <div className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700">
              <FontAwesomeIcon icon={faLock} />
              Confidential Project (No Public Link)
            </div>
          ) : (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="mont inline-flex items-center rounded-lg bg-[var(--linear-bg)] px-6 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:scale-105"
            >
              View Project →
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
