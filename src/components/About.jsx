import React from "react";
import { Link } from "react-scroll";

const HIGHLIGHTS = [
	{
		label: "Formación",
		value: "Ingeniería Informática & Diseño Digital",
	},
	{
		label: "Enfoque",
		value: "Interfaces claras, rápidas y escalables",
	},
	{
		label: "Metodología",
		value: "Arquitectura modular y cuidado del detalle UI",
	},
];

const About = ({ id }) => {
	return (
		<section
			id={id}
			className="relative border-t border-brand-light/10 bg-brand-deep py-20 sm:py-24"
		>
			<div className="mx-auto max-w-6xl px-4 sm:px-6">
				<div className="mb-12 max-w-2xl">
					<span className="inline-block rounded-full border border-brand-light/25 bg-brand/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-brand-light uppercase">
						Sobre Mí
					</span>
					<h2 className="mt-4 text-3xl font-extrabold text-slate-100 sm:text-4xl">
						Diseño visual con{" "}
						<span className="bg-linear-to-r from-brand-light to-brand bg-clip-text text-transparent">
							criterio de ingeniería
						</span>
					</h2>
				</div>

				<div className="grid gap-8 lg:grid-cols-12">
					{/* Columna principal */}
					<div className="rounded-2xl border border-brand-light/15 bg-brand-surface p-7 shadow-xl shadow-black/30 sm:p-9 lg:col-span-7">
						<p className="text-base leading-relaxed text-slate-300 sm:text-lg">
							Soy{" "}
							<strong className="font-semibold text-slate-100">
								Johan Prado
							</strong>
							, desarrollador web y diseñador UI. A lo largo de más de 7 años en
							diseño digital y más de 4 años desarrollando aplicaciones y sitios
							web, he aprendido a unir estética, jerarquía visual y código
							limpio en cada entrega.
						</p>

						<p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
							Me gusta construir soluciones a medida donde cada componente tenga
							un propósito claro, buena respuesta en pantallas móviles y una
							experiencia fluida tanto para el usuario final como para quien
							mantiene el proyecto.
						</p>

						<div className="mt-7 flex flex-wrap items-center gap-4">
							<Link
								to="skill"
								spy={true}
								smooth={true}
								duration={800}
								offset={-80}
								className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-light hover:text-brand-deep"
							>
								<span>Ver Habilidades</span>
								<span aria-hidden="true">↓</span>
							</Link>

							<Link
								to="contact"
								spy={true}
								smooth={true}
								duration={800}
								offset={-80}
								className="cursor-pointer rounded-xl border border-brand-light/25 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-brand-light hover:text-brand-light"
							>
								Hablemos de tu proyecto
							</Link>
						</div>
					</div>

					{/* Columna lateral de pilares */}
					<div className="flex flex-col justify-between gap-4 lg:col-span-5">
						{HIGHLIGHTS.map(({ label, value }) => (
							<div
								key={label}
								className="rounded-2xl border border-brand-light/15 bg-brand-surface/80 p-5 transition hover:border-brand-light/40 hover:bg-brand-surface-hover"
							>
								<p className="text-xs font-semibold tracking-wider text-brand-light uppercase">
									{label}
								</p>
								<p className="mt-1.5 font-heading text-lg font-bold text-slate-100">
									{value}
								</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default About;