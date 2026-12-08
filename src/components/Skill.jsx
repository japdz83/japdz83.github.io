import React from "react";

const SKILL_GROUPS = [
	{
		title: "Front-End & UI",
		description: "Interfaces responsivas, componentes modulares y diseño visual.",
		items: [
			"HTML5",
			"CSS3 / Tailwind CSS",
			"JavaScript (ES6+)",
			"React & Vite",
			"Vue 3",
			"Diseño UI / UX",
		],
	},
	{
		title: "Back-End, CMS & Bases de Datos",
		description: "Lógica de negocio, APIs, tiendas y estructuración de datos.",
		items: [
			"Node.js",
			"PHP",
			"MariaDB / MySQL",
			"WordPress & WooCommerce",
			"REST APIs",
		],
	},
	{
		title: "Flujo de Trabajo & Entorno",
		description: "Control de versiones, calidad de código y entrega continua.",
		items: [
			"Git & GitHub",
			"GitHub Pages",
			"Maquetación Responsive",
			"Optimización de Rendimiento",
		],
	},
];

const Skill = ({ id }) => {
	return (
		<section
			id={id}
			className="bg-grid-pattern relative border-t border-brand-light/10 bg-brand-deep py-20 sm:py-24"
		>
			<div className="mx-auto max-w-6xl px-4 sm:px-6">
				<div className="mb-12 max-w-2xl">
					<span className="inline-block rounded-full border border-brand-light/25 bg-brand/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-brand-light uppercase">
						Habilidades
					</span>
					<h2 className="mt-4 text-3xl font-extrabold text-slate-100 sm:text-4xl">
						Stack y herramientas{" "}
						<span className="bg-linear-to-r from-brand-light to-brand bg-clip-text text-transparent">
							que domino a diario
						</span>
					</h2>
					<p className="mt-3 text-sm text-slate-400 sm:text-base">
						Una combinación práctica de desarrollo front-end, diseño de
						interfaces y soporte full-stack para llevar proyectos de principio a
						fin.
					</p>
				</div>

				<div className="grid gap-6 md:grid-cols-3">
					{SKILL_GROUPS.map(({ title, description, items }) => (
						<article
							key={title}
							className="flex flex-col rounded-2xl border border-brand-light/15 bg-brand-surface p-6 shadow-lg shadow-black/25 transition hover:-translate-y-1 hover:border-brand-light/40"
						>
							<h3 className="font-heading text-xl font-bold text-slate-100">
								{title}
							</h3>
							<p className="mt-2 text-sm text-slate-400">{description}</p>

							<div className="mt-5 flex flex-wrap gap-2 pt-2">
								{items.map((tech) => (
									<span
										key={tech}
										className="rounded-lg border border-brand-light/20 bg-brand/10 px-3 py-1.5 text-xs font-semibold text-brand-light"
									>
										{tech}
									</span>
								))}
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
};

export default Skill;