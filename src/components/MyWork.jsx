import React from "react";
import { Link } from "react-scroll";

const PROJECTS = [
	{
		title: "Plataforma & Sitio Web Corporativo",
		category: "Desarrollo Front-End & UI",
		description:
			"Interfaz moderna y adaptable diseñada para presentar servicios, flujos clave y propuesta de valor con navegación fluida.",
		stack: ["React", "Vite", "Tailwind CSS"],
		liveUrl: "#",
		repoUrl: "#",
	},
	{
		title: "Panel Administrativo & Gestión",
		category: "Aplicación Web",
		description:
			"Flujos estructurados, vistas de detalle, filtros y estados claros orientados a la productividad diaria.",
		stack: ["JavaScript", "UI/UX", "REST API"],
		liveUrl: "#",
		repoUrl: "#",
	},
	{
		title: "Landing & Catálogo Digital",
		category: "Diseño UI & Maquetación",
		description:
			"Arquitectura visual enfocada en jerarquía tipográfica, tiempos de carga rápidos y llamada a la acción directa.",
		stack: ["HTML5", "CSS3", "Responsive"],
		liveUrl: "#",
		repoUrl: "#",
	},
];

const MyWork = ({ id }) => {
	return (
		<section
			id={id}
			className="bg-grid-pattern relative border-t border-brand-light/10 bg-brand-deep py-20 sm:py-24"
		>
			<div className="mx-auto max-w-6xl px-4 sm:px-6">
				<div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
					<div className="max-w-2xl">
						<span className="inline-block rounded-full border border-brand-light/25 bg-brand/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-brand-light uppercase">
							Portafolio
						</span>
						<h2 className="mt-4 text-3xl font-extrabold text-slate-100 sm:text-4xl">
							Proyectos{" "}
							<span className="bg-linear-to-r from-brand-light to-brand bg-clip-text text-transparent">
								seleccionados
							</span>
						</h2>
						<p className="mt-3 text-sm text-slate-400 sm:text-base">
							Una muestra de trabajos donde combino criterio de diseño de
							interfaces, estructura clara y desarrollo web moderno.
						</p>
					</div>

					<a
						href="https://wa.me/584129384903?text=Hola%20quiero%20información%20para%20realizar%20un%20proyecto%20que%20tengo%20en%20mente"
						target="_blank"
						rel="noreferrer"
						aria-label="WhatsApp"
						spy={true}
						smooth={true}
						duration={800}
						offset={-80}
						className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-xl border border-brand-light/30 bg-brand-surface px-4 py-2.5 text-sm font-semibold text-brand-light transition hover:border-brand-light hover:bg-brand-surface-hover"
					>
						<span>¿Tienes un proyecto en mente?</span>
						<span aria-hidden="true">→</span>
					</a>
				</div>

				<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
					{PROJECTS.map(
						({ title, category, description, image, stack, liveUrl, repoUrl }) => (
							<article
								key={title}
								className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-brand-light/15 bg-brand-surface shadow-lg shadow-black/25 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-light/45 hover:bg-brand-surface-hover"
							>
								<div>
									{/* Vista previa superior */}
									<div className="relative flex h-44 w-full items-center justify-center overflow-hidden border-b border-brand-light/10 bg-linear-to-br from-brand-deep via-brand-surface to-brand/20">
										{image ? (
											<img
												src={image}
												alt={title}
												className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
											/>
										) : (
											<span className="font-mono text-xs font-semibold tracking-wider text-brand-light/80 uppercase">
												{category}
											</span>
										)}
									</div>

									{/* Contenido de la tarjeta */}
									<div className="p-6">
										<p className="font-mono text-xs font-semibold tracking-wider text-brand-light uppercase">
											{category}
										</p>
										<h3 className="mt-2 font-heading text-xl font-bold text-slate-100 transition-colors group-hover:text-brand-light">
											{title}
										</h3>
										<p className="mt-2.5 text-sm leading-relaxed text-slate-400">
											{description}
										</p>

										<div className="mt-5 flex flex-wrap gap-2">
											{stack.map((tech) => (
												<span
													key={tech}
													className="rounded-md border border-brand-light/20 bg-brand/10 px-2.5 py-1 text-xs font-medium text-brand-light"
												>
													{tech}
												</span>
											))}
										</div>
									</div>
								</div>

								{/* Enlaces inferiores */}
								<div className="flex items-center justify-between border-t border-brand-light/10 px-6 py-4 text-sm font-semibold">
									<a
										href={liveUrl}
										target="_blank"
										rel="noreferrer"
										className="inline-flex items-center gap-1.5 text-brand-light transition hover:text-brand"
									>
										<span>Ver proyecto</span>
										<span aria-hidden="true">↗</span>
									</a>

									<a
										href={repoUrl}
										target="_blank"
										rel="noreferrer"
										className="text-slate-400 transition hover:text-slate-100"
									>
										Código
									</a>
								</div>
							</article>
						)
					)}
				</div>
			</div>
		</section>
	);
};

export default MyWork;