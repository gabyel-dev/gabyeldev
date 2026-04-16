import ProjCard from "./Projects_Card";

export default function Projects() {
  const proj = [
    {
      id: 1,
      title: "Blockstone - Sales Tracking",
      description:
        "A sales tracking platform built for a printing business. This is a confidential project and is not publicly accessible.",
      link: "https://blockstone-prints.vercel.app/",
      confidential: true,
      lang1: "React",
      lang2: "Express",
      lang3: "Supabase",
      image: "/projects/blockstone.png",
    },
    {
      id: 2,
      title: "Task Manager",
      description: "A productivity app to organize your daily tasks",
      link: "#",
      confidential: false,
      lang1: "JavaScript",
      lang2: "Firebase",
      lang3: "Material UI",
      image: "/task-manager.jpg",
    },
    {
      id: 3,
      title: "E-commerce Site",
      description: "Online store with product filtering and cart functionality",
      link: "#",
      confidential: false,
      lang1: "React",
      lang2: "Node.js",
      lang3: "MongoDB",
      image: "/ecommerce.jpg",
    },
  ];

  const totalProjects = proj.length;
  const confidentialCount = proj.filter(
    (project) => project.confidential,
  ).length;
  const publicCount = totalProjects - confidentialCount;

  return (
    <section className="__projects__ w-full min-h-screen overflow-x-hidden bg-[var(--bg)] py-20 sm:py-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="mont mt-3 text-3xl font-black text-[var(--black)] sm:text-4xl">
            Side Projects
          </h1>

          <div className="mt-6 flex items-center justify-center gap-3 sm:gap-4">
            <div className="rounded-full bg-white px-4 py-2 text-sm shadow-sm ring-1 ring-slate-200">
              <span className="mont font-bold text-[var(--black)]">
                {totalProjects}
              </span>
              <span className="karla ml-2 text-slate-500">Total</span>
            </div>
            <div className="rounded-full bg-white px-4 py-2 text-sm shadow-sm ring-1 ring-slate-200">
              <span className="mont font-bold text-emerald-700">
                {publicCount}
              </span>
              <span className="karla ml-2 text-slate-500">Public</span>
            </div>
            <div className="rounded-full bg-white px-4 py-2 text-sm shadow-sm ring-1 ring-slate-200">
              <span className="mont font-bold text-rose-700">
                {confidentialCount}
              </span>
              <span className="karla ml-2 text-slate-500">Private</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-10 sm:gap-12 lg:gap-14">
          {proj.map((project) => (
            <ProjCard
              key={project.id}
              title={project.title}
              description={project.description}
              link={project.link}
              lang1={project.lang1}
              lang2={project.lang2}
              lang3={project.lang3}
              image={project.image}
              confidential={project.confidential}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
