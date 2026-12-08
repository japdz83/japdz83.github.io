import React, { useEffect, useState } from "react";
import { Link } from "react-scroll";
import logo from "../img/Logo-type-min.png";

const NAV_LINKS = [
	{ id: "inicio", text: "Inicio" },
	{ id: "about", text: "Sobre Mí" },
	{ id: "skill", text: "Habilidades" },
	{ id: "services", text: "Servicios" },
	{ id: "work", text: "Portafolio" },
	{ id: "contact", text: "Contacto" },
];

const Navbar = () => {
	const [open, setOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 20);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	useEffect(() => {
		if (!open) return undefined;

		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		const onKeyDown = (e) => {
			if (e.key === "Escape") setOpen(false);
		};
		window.addEventListener("keydown", onKeyDown);

		return () => {
			document.body.style.overflow = prevOverflow;
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [open]);

	const closeMenu = () => setOpen(false);

	return (
		<>
			<div className="sticky top-0 z-50 px-4 pt-3 sm:px-6">
				<header
					className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-5 py-3 backdrop-blur-md transition-all duration-300 ${scrolled
						? "border-brand-light/25 bg-brand-surface/90 shadow-lg shadow-black/40"
						: "border-brand-light/15 bg-brand-surface/70"
						}`}
				>
					<Link
						to="inicio"
						spy={true}
						smooth={true}
						duration={800}
						offset={-80}
						onClick={closeMenu}
						className="flex cursor-pointer items-center"
					>
						<img
							src={logo}
							alt="Johan Prado"
							className="h-8 w-auto object-contain"
						/>
					</Link>

					<nav
						className="hidden items-center gap-7 md:flex"
						aria-label="Navegación principal"
					>
						{/* En escritorio (<nav>) */}
						{NAV_LINKS.map(({ id, text }) => (
							<Link
								key={id}
								to={id}
								activeClass="nav-item-active"
								spy={true}
								smooth={true}
								duration={800}
								offset={-80}
								className="relative cursor-pointer text-sm font-medium text-slate-300 transition-colors hover:text-brand-light"
							>
								{text}
							</Link>
						))}

						<Link
							to="contact"
							spy={true}
							smooth={true}
							duration={800}
							offset={-80}
							className="cursor-pointer rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white shadow-md shadow-brand/25 transition-all hover:-translate-y-0.5 hover:bg-brand-light hover:text-brand-deep"
						>
							Contactar
						</Link>
					</nav>

					<button
						type="button"
						onClick={() => setOpen(true)}
						aria-label="Abrir menú"
						aria-expanded={open}
						aria-controls="mobile-drawer"
						className="flex h-10 w-10 items-center justify-center rounded-lg border border-brand-light/20 text-xl text-slate-100 transition hover:border-brand-light hover:text-brand-light md:hidden"
					>
						☰
					</button>
				</header>
			</div>

			{/* Backdrop */}
			<div
				onClick={closeMenu}
				aria-hidden="true"
				className={`fixed inset-0 z-50 bg-brand-deep/70 backdrop-blur-xs transition-opacity duration-300 ${open
					? "pointer-events-auto opacity-100"
					: "pointer-events-none opacity-0"
					}`}
			/>

			{/* Drawer móvil */}
			<aside
				id="mobile-drawer"
				aria-label="Menú móvil"
				className={`fixed top-0 right-0 z-50 flex h-full w-72 max-w-[82vw] flex-col gap-2 border-l border-brand-light/20 bg-brand-surface p-6 shadow-2xl transition-transform duration-300 ease-out ${open ? "translate-x-0" : "translate-x-full"
					}`}
			>
				<div className="flex items-center justify-between pb-3">
					<span className="font-heading text-sm font-bold tracking-wider text-brand-light uppercase">
						Menú
					</span>
					<button
						type="button"
						onClick={closeMenu}
						aria-label="Cerrar menú"
						className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-lg text-slate-300 transition hover:border-rose-400 hover:text-rose-400"
					>
						✕
					</button>
				</div>

				<div className="h-px w-full bg-brand-light/15" />

				<div className="mt-2 flex flex-col gap-1.5">
					{/* En el cajón móvil (<aside>) */}
					{NAV_LINKS.map(({ id, text }) => (
						<Link
							key={id}
							to={id}
							activeClass="nav-drawer-active"
							spy={true}
							smooth={true}
							duration={800}
							offset={-80}
							onClick={closeMenu}
							className="cursor-pointer rounded-xl border border-transparent px-4 py-3 text-base font-semibold text-slate-200 transition hover:bg-brand-surface-hover hover:text-brand-light"
						>
							{text}
						</Link>
					))}
				</div>

				<Link
					to="contact"
					spy={true}
					smooth={true}
					duration={800}
					offset={-80}
					onClick={closeMenu}
					className="mt-auto cursor-pointer rounded-xl bg-brand py-3 text-center text-sm font-bold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-light hover:text-brand-deep"
				>
					Iniciar Proyecto
				</Link>
			</aside>
		</>
	);
};

export default Navbar;