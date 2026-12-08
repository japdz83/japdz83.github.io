import React, { useEffect, useState } from "react";
import { Link } from "react-scroll";
// import heroImg from "../img/img-intro-web.png";
// Cambia esta línea arriba en Hero.jsx:
import heroImg from "../img/hero-workstation.jpeg";
import cvPdf from "../img/CV-JohanPrado.pdf";
import GithubIcon from "./icons/GithubIcon";
import LinkedinIcon from "./icons/LinkedinIcon";
import WhatsappIcon from "./icons/WhatsappIcon";
import EmailIcon from "./icons/EmailIcon";

const PHRASES = [
	"Construyo experiencias digitales memorables",
	"Interfaces modernas y equilibradas",
	"Diseño UI centrado en usabilidad y rendimiento",
];

const TypewriterLine = () => {
	const [index, setIndex] = useState(0);
	const [text, setText] = useState("");
	const [deleting, setDeleting] = useState(false);

	useEffect(() => {
		const current = PHRASES[index] || "";
		let timer;

		if (!deleting && text.length < current.length) {
			timer = setTimeout(() => {
				setText(current.slice(0, text.length + 1));
			}, 38);
		} else if (!deleting && text.length === current.length) {
			timer = setTimeout(() => setDeleting(true), 1500);
		} else if (deleting && text.length > 0) {
			timer = setTimeout(() => {
				setText(current.slice(0, text.length - 1));
			}, 20);
		} else if (deleting && text.length === 0) {
			setDeleting(false);
			setIndex((prev) => (prev + 1) % PHRASES.length);
		}

		return () => clearTimeout(timer);
	}, [text, deleting, index]);

	return (
		<p className="mt-4 min-h-7 font-mono text-base font-medium text-slate-300 sm:text-lg">
			<span>{text}</span>
			<span className="ml-1 animate-pulse text-brand-light">|</span>
		</p>
	);
};

const Hero = ({ id }) => {
	return (
		<section
			id={id}
			className="bg-grid-pattern relative overflow-hidden pt-10 pb-20 sm:pt-16 sm:pb-28"
		>
			{/* Resplandor ambiental superior */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -top-32 left-1/2 h-96 w-225 -translate-x-1/2 rounded-full bg-brand/15 blur-3xl"
			/>

			<div className="relative mx-auto max-w-6xl px-4 sm:px-6">
				<div className="grid items-center gap-12 lg:grid-cols-12">
					{/* Columna izquierda */}
					<div className="lg:col-span-7">
						<div className="inline-flex items-center gap-2 rounded-full border border-brand-light/30 bg-brand/10 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-brand-light uppercase">
							<span className="h-2 w-2 rounded-full bg-brand-light" />
							Disponible para proyectos
						</div>

						<h1 className="mt-6 text-4xl leading-tight font-extrabold text-slate-100 sm:text-5xl lg:text-[3.25rem]">
							Hola, soy Johan Prado{" "}
							<span className="block bg-linear-to-r from-brand-light to-brand bg-clip-text text-transparent">
								Desarrollador FullStack &amp; Diseñador UI
							</span>
						</h1>

						<TypewriterLine />

						<p className="mt-4 max-w-xl text-base leading-relaxed text-slate-400">
							Combino más de 7 años de criterio en diseño digital con desarrollo
							web moderno para transformar ideas en productos rápidos, claros y
							atractivos.
						</p>

						{/* Botones principales */}
						<div className="mt-8 flex flex-wrap items-center gap-4">
							<Link
								to="work"
								spy={true}
								smooth={true}
								duration={800}
								offset={-80}
								className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/30 transition-all hover:-translate-y-0.5 hover:bg-brand-light hover:text-brand-deep"
							>
								<span>Ver Portafolio</span>
								<span aria-hidden="true">→</span>
							</Link>

							<a
								href={cvPdf}
								download="CV-Johan-Prado.pdf"
								className="inline-flex items-center gap-2 rounded-xl border border-brand-light/30 bg-brand-surface/80 px-6 py-3.5 text-sm font-semibold text-slate-100 transition-all hover:-translate-y-0.5 hover:border-brand-light hover:bg-brand-surface-hover"
							>
								<span>Descargar CV</span>
							</a>
						</div>

						{/* Redes + Métricas rápidas */}
						<div className="mt-10 flex flex-wrap items-center gap-8 border-t border-brand-light/15 pt-7">
							<div className="flex items-center gap-3">
								<a
									href="https://github.com/japdz83"
									target="_blank"
									rel="noreferrer"
									aria-label="GitHub"
									className="flex h-10 w-10 items-center justify-center rounded-lg border border-brand-light/20 bg-brand-surface text-slate-300 transition hover:border-brand-light hover:text-brand-light"
								>
									<GithubIcon className="h-5 w-5" />
								</a>
								<a
									href="https://www.linkedin.com/in/johan-prado-74631b25/"
									target="_blank"
									rel="noreferrer"
									aria-label="LinkedIn"
									className="flex h-10 w-10 items-center justify-center rounded-lg border border-brand-light/20 bg-brand-surface text-slate-300 transition hover:border-brand-light hover:text-brand-light"
								>
									<LinkedinIcon className="h-5 w-5" />
								</a>
								<a
									href="https://wa.me/584129384903?text=Hola%20en%20que%20te%20puedo%20ayudar"
									target="_blank"
									rel="noreferrer"
									aria-label="WhatsApp"
									className="flex h-10 w-10 items-center justify-center rounded-lg border border-brand-light/20 bg-brand-surface text-slate-300 transition hover:border-brand-light hover:text-brand-light"
								>
									<WhatsappIcon className="h-5 w-5" />
								</a>
								<a
									href="mailto:japdz83@gmail.com"
									aria-label="Correo"
									className="flex h-10 w-10 items-center justify-center rounded-lg border border-brand-light/20 bg-brand-surface text-slate-300 transition hover:border-brand-light hover:text-brand-light"
								>
									<EmailIcon className="h-5 w-5" />
								</a>
							</div>

							<div className="hidden h-8 w-px bg-brand-light/15 sm:block" />

							<div className="flex items-center gap-7">
								<div>
									<p className="font-heading text-2xl font-extrabold text-brand-light">
										4+
									</p>
									<p className="text-xs text-slate-400">Años en Desarrollo</p>
								</div>
								<div>
									<p className="font-heading text-2xl font-extrabold text-brand-light">
										7+
									</p>
									<p className="text-xs text-slate-400">Años Diseño Digital</p>
								</div>
							</div>
						</div>
					</div>

					{/* Columna derecha: Ilustración */}
					{/* <div className="relative flex items-center justify-center lg:col-span-5">
						<div
							aria-hidden="true"
							className="pointer-events-none absolute h-80 w-80 rounded-full bg-brand/25 blur-3xl"
						/>
						<img
							src={heroImg}
							alt="Desarrollo Front-End y Diseño UI"
							className="heroImg relative z-10 w-full max-w-md drop-shadow-[0_20px_35px_rgba(0,159,227,0.22)]"
						/>
					</div> */}
					{/* // Y en el bloque de la columna derecha: */}
					<div className="relative flex items-center justify-center lg:col-span-5">
						<div
							aria-hidden="true"
							className="pointer-events-none absolute h-80 w-80 rounded-full bg-brand/25 blur-3xl"
						/>
						<img
							src={heroImg}
							alt="Estación de trabajo isométrica de Desarrollo Front-End y Diseño UI"
							className="relative z-10 w-full max-w-md rounded-3xl mix-blend-lighten [mask-image:radial-gradient(circle,black_62%,transparent_98%)]"
						/>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Hero;