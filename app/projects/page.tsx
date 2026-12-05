
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Vince Amigo",
};

const projects = [
  {
    id: 1,
    name: "Student Attendance Management System",
    description:
      "A web-based application designed to record student attendance, manage student information, and monitor attendance history efficiently.",
  },
  {
    id: 2,
    name: "Online Library Management System",
    description:
      "A system developed to organize library resources, manage book inventories, track borrowed and returned books, and maintain student borrowing records.",
  },
  {
    id: 3,
    name: "Inventory Management System",
    description:
      "An application designed to manage product information, monitor stock levels, record incoming and outgoing items, and simplify inventory tracking.",
  },
];

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">
        PROJECTS PAGE
      </h1>

      <p className="mt-2">
        Welcome to my portfolio. Here are some of my recent projects.
      </p>

      <div className="mt-6 space-y-4">
        {projects.map((project) => (
          <div key={project.id}>
            <h2 className="text-xl font-semibold">
              {project.name}
            </h2>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
