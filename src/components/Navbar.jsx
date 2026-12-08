import React, { useEffect, useState } from "react";
import { Link } from "react-scroll";
import logo from "../img/Logo-type-min.png";

const SmallIcon = ({ symbol }) => (
	<span aria-hidden='true' style={{ fontSize: "16px", lineHeight: 1 }}>
		{symbol}
	</span>
);

const NAV_LINKS = [
	{ id: "inicio", text: "Inicio", icon: <SmallIcon symbol='•' /> },
	{ id: "about", text: "Sobre Mi", icon: <SmallIcon symbol='i' /> },
	{ id: "skill", text: "Skill", icon: <SmallIcon symbol='*' /> },
	{ id: "services", text: "Servicios", icon: <SmallIcon symbol='✦' /> },
	{ id: "work", text: "Portafolio", icon: <SmallIcon symbol='◈' /> },
	{ id: "contact", text: "Contácto", icon: <SmallIcon symbol='✉' /> },
];

const Navbar = () => {
	const [open, setOpen] = useState(false);

	useEffect(() => {
		if (!open) return undefined;

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		const handleKeyDown = (event) => {
			if (event.key === "Escape") {
				setOpen(false);
			}
		};

		window.addEventListener("keydown", handleKeyDown);

		return () => {
			document.body.style.overflow = previousOverflow;
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [open]);

	const closeMenu = () => setOpen(false);

	return (
		<>
			<header className='navbar-header'>
				<Link
					to='inicio'
					spy={true}
					smooth={true}
					duration={800}
					offset={-70}
					onClick={closeMenu}
					className='navbar-logo-link'
				>
					<img src={logo} alt='LOGO' className='navbar-logo-img' />
				</Link>

				<nav className='navbar-nav' aria-label='Navegación principal'>
					{NAV_LINKS.map(({ id, text }) => (
						<Link
							key={id}
							to={id}
							activeClass='active'
							spy={true}
							smooth={true}
							duration={800}
							offset={-70}
							className='navbar-link'
						>
							{text}
						</Link>
					))}
				</nav>

				<button
					type='button'
					onClick={() => setOpen(true)}
					aria-label='Abrir menú'
					aria-expanded={open}
					aria-controls='mobile-drawer'
					className='navbar-burger-btn'
				>
					☰
				</button>
			</header>

			<div
				onClick={closeMenu}
				aria-hidden='true'
				className={`navbar-backdrop ${open ? "is-open" : ""}`}
			/>

			<aside
				id='mobile-drawer'
				aria-label='Menú de navegación'
				className={`navbar-drawer ${open ? "is-open" : ""}`}
			>
				<div className='navbar-drawer-header'>
					<button
						type='button'
						onClick={closeMenu}
						aria-label='Cerrar menú'
						className='navbar-close-btn'
					>
						✕
					</button>
				</div>

				<hr className='navbar-drawer-divider' />

				{NAV_LINKS.map(({ id, text, icon }) => (
					<Link
						key={id}
						to={id}
						activeClass='active'
						spy={true}
						smooth={true}
						duration={800}
						offset={-70}
						onClick={closeMenu}
						className='navbar-drawer-link'
					>
						{icon}
						<span>{text}</span>
					</Link>
				))}
			</aside>
		</>
	);
};

export default Navbar;
