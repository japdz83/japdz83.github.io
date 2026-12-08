import React from "react";
import { Link } from "react-scroll";
import logo from "../img/Logo-type-min.png";

const Footer = () => {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="border-t border-brand-light/15 bg-brand-deep py-10 text-slate-400">
			<div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
				<div className="flex items-center gap-3">
					<img
						src={logo}
						alt="Johan Prado"
						className="h-7 w-auto object-contain"
					/>
					<span className="text-xs text-slate-500">
						© {currentYear} Johan Prado. Todos los derechos reservados.
					</span>
				</div>

				<Link
					to="inicio"
					spy={true}
					smooth={true}
					duration={800}
					offset={-80}
					className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-brand-light/20 bg-brand-surface px-3.5 py-2 text-xs font-semibold text-brand-light transition hover:border-brand-light hover:bg-brand-surface-hover"
				>
					<span>Volver arriba</span>
					<span aria-hidden="true">↑</span>
				</Link>
			</div>
		</footer>
	);
};

export default Footer;