import React from "react";
import { Link } from "react-scroll";

const SERVICES = [
	{
		badge: "01 · UI & Producto",
		title: "Diseño de Interfaces (UI/UX)",
		description:
			"Interfaces claras, coherentes y pensadas para que el usuario entienda y actúe sin fricción en escritorio y móvil.",
		points: [
			"Sistemas de diseño y componentes reutilizables",
			"Jerarquía visual, tipografía y paletas con buen contraste",
			"Prototipos y layouts orientados a conversión",
		],
	},
	{
		badge: "02 · Web Apps & Sitios",
		title: "Desarrollo Web Front-End",
		description:
			"Construcción de sitios y aplicaciones web rápidas, responsivas y mantenibles con React, Vite y Tailwind CSS.",
		points: [
			"Arquitectura modular de componentes y estados",
			"Animaciones sutiles y scroll fluido",
			"Optimización de carga y adaptabilidad a cualquier pantalla",
		],
	},
	{
		badge: "03 · Soluciones a Medida",
		title: "Webs Corporativas & E-Commerce",
		description:
			"Presencia digital profesional para marcas y negocios, desde landing pages hasta tiendas o paneles con integración de datos.",
		points: [
			"Sitios institucionales, portafolios y catálogos",
			"Integración con APIs, bases de datos o CMS",
			"Entrega lista para desplegar y escalar",
		],
	},
];

const Services = ({ id }) => {
	return (
		<section
			id={id}
			className="relative border-t border-brand-light/10 bg-brand-deep py-20 sm:py-24"
		>
			<div className="mx-auto max-w-6xl px-4 sm:px-6">
				<div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
					<div className="max-w-2xl">
						<span className="inline-block rounded-full border border-brand-light/25 bg-brand/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-brand-light uppercase">
							Servicios
						</span>
						<h2 className="mt-4 text-3xl font-extrabold text-slate-100 sm:text-4xl">
							Cómo puedo ayudar a{" "}
							<span className="bg-linear-to-r from-brand-light to-brand bg-clip-text text-transparent">
								impulsar tu proyecto
							</span>
						</h2>
						<p className="mt-3 text-sm text-slate-400 sm:text-base">
							Soluciones web enfocadas en estética cuidada, buen rendimiento y
							código limpio que puedas mantener y ampliar con el tiempo.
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
						<span>Consultar disponibilidad</span>
						<span aria-hidden="true">→</span>
					</a>
				</div>

				<div className="grid gap-6 md:grid-cols-3">
					{SERVICES.map(({ badge, title, description, points }) => (
						<article
							key={title}
							className="group flex flex-col justify-between rounded-2xl border border-brand-light/15 bg-brand-surface p-7 shadow-lg shadow-black/25 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-light/45 hover:bg-brand-surface-hover"
						>
							<div>
								<span className="inline-block font-mono text-xs font-semibold tracking-wider text-brand-light">
									{badge}
								</span>

								<h3 className="mt-3 font-heading text-xl font-bold text-slate-100 transition-colors group-hover:text-brand-light">
									{title}
								</h3>

								<p className="mt-3 text-sm leading-relaxed text-slate-400">
									{description}
								</p>

								<ul className="mt-6 space-y-2.5 border-t border-brand-light/10 pt-5 text-sm text-slate-300">
									{points.map((point) => (
										<li key={point} className="flex items-start gap-2.5">
											<span
												aria-hidden="true"
												className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-light"
											/>
											<span>{point}</span>
										</li>
									))}
								</ul>
							</div>

							<div className="mt-7 pt-2">
								<Link
									to="contact"
									spy={true}
									smooth={true}
									duration={800}
									offset={-80}
									className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-brand-light transition hover:gap-2.5 hover:text-brand"
								>
									<span>Solicitar este servicio</span>
									<span aria-hidden="true">→</span>
								</Link>
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
};

export default Services;