import React, { useState } from "react";
import GithubIcon from "./icons/GithubIcon";
import LinkedinIcon from "./icons/LinkedinIcon";
import WhatsappIcon from "./icons/WhatsappIcon";
import EmailIcon from "./icons/EmailIcon";

const EMAIL = "japdz83@gmail.com";
const WHATSAPP_NUMBER = "584129384903";

const CONTACT_CHANNELS = [
	{
		label: "WhatsApp Directo",
		value: "+58 412-9384903",
		hint: "Respuesta rápida para consultas y presupuestos",
		href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
			"Hola Johan, vi tu portafolio y me gustaría conversar sobre un proyecto."
		)}`,
		icon: WhatsappIcon,
	},
	{
		label: "Correo Electrónico",
		value: EMAIL,
		hint: "Ideal para requerimientos detallados o propuestas",
		href: `mailto:${EMAIL}`,
		icon: EmailIcon,
	},
	{
		label: "LinkedIn",
		value: "in/johan-prado-74631b25",
		hint: "Perfil profesional y trayectoria",
		href: "https://www.linkedin.com/in/johan-prado-74631b25/",
		icon: LinkedinIcon,
	},
	{
		label: "GitHub",
		value: "github.com/japdz83",
		hint: "Repositorios y código abierto",
		href: "https://github.com/japdz83",
		icon: GithubIcon,
	},
];

const Contact = ({ id }) => {
	const [copied, setCopied] = useState(false);
	const [form, setForm] = useState({
		name: "",
		email: "",
		subject: "",
		message: "",
	});

	const handleCopyEmail = async () => {
		try {
			await navigator.clipboard.writeText(EMAIL);
			setCopied(true);
			setTimeout(() => setCopied(false), 2200);
		} catch {
			window.location.href = `mailto:${EMAIL}`;
		}
	};

	const handleChange = (e) => {
		const { name, value } = e.target;
		setForm((prev) => ({ ...prev, [name]: value }));
	};

	const handleMailSubmit = (e) => {
		e.preventDefault();
		const subjectText =
			form.subject.trim() || `Contacto desde Portafolio - ${form.name}`;
		const bodyText = `Hola Johan,\n\nSoy ${form.name} (${form.email}).\n\n${form.message}`;
		window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
			subjectText
		)}&body=${encodeURIComponent(bodyText)}`;
	};

	const handleWhatsAppSend = () => {
		const text = form.message.trim()
			? `Hola Johan, soy ${form.name || "un visitante de tu web"}. ${form.message}`
			: "Hola Johan, vi tu portafolio y me gustaría conversar contigo.";
		window.open(
			`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
			"_blank",
			"noopener,noreferrer"
		);
	};

	return (
		<section
			id={id}
			className="relative overflow-hidden border-t border-brand-light/10 bg-brand-deep py-20 sm:py-24"
		>
			{/* Resplandor ambiental inferior */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -bottom-32 left-1/2 h-80 w-200 -translate-x-1/2 rounded-full bg-brand/15 blur-3xl"
			/>

			<div className="relative mx-auto max-w-6xl px-4 sm:px-6">
				<div className="mb-12 max-w-2xl">
					<span className="inline-block rounded-full border border-brand-light/25 bg-brand/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-brand-light uppercase">
						Contacto
					</span>
					<h2 className="mt-4 text-3xl font-extrabold text-slate-100 sm:text-4xl">
						Construyamos algo{" "}
						<span className="bg-linear-to-r from-brand-light to-brand bg-clip-text text-transparent">
							juntos
						</span>
					</h2>
					<p className="mt-3 text-sm text-slate-400 sm:text-base">
						¿Tienes un proyecto web, necesitas rediseñar tu interfaz o buscas
						sumar soporte Front-End a tu equipo? Escríbeme por tu canal
						preferido.
					</p>
				</div>

				<div className="grid gap-8 lg:grid-cols-12">
					{/* Columna izquierda: Canales directos */}
					<div className="flex flex-col justify-between gap-4 lg:col-span-5">
						<div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
							{CONTACT_CHANNELS.map(
								({ label, value, hint, href, icon: Icon }) => (
									<a
										key={label}
										href={href}
										target={href.startsWith("mailto:") ? undefined : "_blank"}
										rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
										className="group flex items-start gap-4 rounded-2xl border border-brand-light/15 bg-brand-surface p-4 transition-all hover:-translate-y-0.5 hover:border-brand-light/45 hover:bg-brand-surface-hover"
									>
										<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-light/20 bg-brand/10 text-brand-light transition group-hover:bg-brand group-hover:text-white">
											<Icon className="h-5 w-5" />
										</div>
										<div className="min-w-0">
											<p className="font-heading text-sm font-bold text-slate-100 group-hover:text-brand-light">
												{label}
											</p>
											<p className="truncate text-sm font-medium text-brand-light">
												{value}
											</p>
											<p className="mt-0.5 text-xs text-slate-400">{hint}</p>
										</div>
									</a>
								)
							)}
						</div>

						{/* Acción rápida para copiar correo */}
						<div className="flex items-center justify-between gap-3 rounded-2xl border border-brand-light/20 bg-brand-surface/70 px-4 py-3.5">
							<div className="min-w-0">
								<p className="text-xs text-slate-400">Correo directo</p>
								<p className="truncate font-mono text-sm font-semibold text-slate-100">
									{EMAIL}
								</p>
							</div>
							<button
								type="button"
								onClick={handleCopyEmail}
								className="shrink-0 cursor-pointer rounded-lg border border-brand-light/30 bg-brand/15 px-3 py-1.5 text-xs font-semibold text-brand-light transition hover:bg-brand hover:text-white"
							>
								{copied ? "¡Copiado!" : "Copiar"}
							</button>
						</div>
					</div>

					{/* Columna derecha: Formulario rápido */}
					<form
						onSubmit={handleMailSubmit}
						className="rounded-2xl border border-brand-light/15 bg-brand-surface p-6 shadow-xl shadow-black/30 sm:p-8 lg:col-span-7"
					>
						<h3 className="font-heading text-xl font-bold text-slate-100">
							Envíame un mensaje rápido
						</h3>
						<p className="mt-1 text-sm text-slate-400">
							Completa los datos y elige enviarlo por correo o abrirlo directo
							en WhatsApp.
						</p>

						<div className="mt-6 grid gap-4 sm:grid-cols-2">
							<div>
								<label
									htmlFor="contact-name"
									className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
								>
									Tu nombre
								</label>
								<input
									id="contact-name"
									name="name"
									type="text"
									required
									value={form.name}
									onChange={handleChange}
									placeholder="Ej. María Gómez"
									className="mt-2 w-full rounded-xl border border-brand-light/20 bg-brand-deep/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition outline-none focus:border-brand-light"
								/>
							</div>

							<div>
								<label
									htmlFor="contact-email"
									className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
								>
									Tu correo
								</label>
								<input
									id="contact-email"
									name="email"
									type="email"
									required
									value={form.email}
									onChange={handleChange}
									placeholder="nombre@empresa.com"
									className="mt-2 w-full rounded-xl border border-brand-light/20 bg-brand-deep/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition outline-none focus:border-brand-light"
								/>
							</div>
						</div>

						<div className="mt-4">
							<label
								htmlFor="contact-subject"
								className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
							>
								Asunto
							</label>
							<input
								id="contact-subject"
								name="subject"
								type="text"
								value={form.subject}
								onChange={handleChange}
								placeholder="Desarrollo web, rediseño UI, consulta..."
								className="mt-2 w-full rounded-xl border border-brand-light/20 bg-brand-deep/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition outline-none focus:border-brand-light"
							/>
						</div>

						<div className="mt-4">
							<label
								htmlFor="contact-message"
								className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
							>
								Mensaje
							</label>
							<textarea
								id="contact-message"
								name="message"
								rows={4}
								required
								value={form.message}
								onChange={handleChange}
								placeholder="Cuéntame brevemente qué tienes en mente..."
								className="mt-2 w-full resize-none rounded-xl border border-brand-light/20 bg-brand-deep/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition outline-none focus:border-brand-light"
							/>
						</div>

						<div className="mt-6 flex flex-wrap items-center gap-3">
							<button
								type="submit"
								className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand/25 transition hover:-translate-y-0.5 hover:bg-brand-light hover:text-brand-deep"
							>
								<span>Enviar por Correo</span>
								<span aria-hidden="true">→</span>
							</button>

							<button
								type="button"
								onClick={handleWhatsAppSend}
								className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-brand-light/30 bg-brand-deep/70 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-brand-light hover:text-brand-light"
							>
								<span>Enviar por WhatsApp</span>
							</button>
						</div>
					</form>
				</div>
			</div>
		</section>
	);
};

export default Contact;