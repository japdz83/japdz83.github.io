import React from "react";
import { Container, Grid, makeStyles, Typography } from "@material-ui/core";
import BrushOutline from "./icons/BrushOutline";

const LaptopSvg = ({ className }) => (
	<svg
		className={className}
		viewBox='0 0 24 24'
		fill='currentColor'
		aria-hidden='true'
	>
		<path d='M20 18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z' />
	</svg>
);

const SettingsSvg = ({ className }) => (
	<svg
		className={className}
		viewBox='0 0 24 24'
		fill='currentColor'
		aria-hidden='true'
	>
		<path d='M19.14 12.94c.04-.31.06-.63.06-.94 0-.31-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84a.48.48 0 0 0-.48.41l-.36 2.54c-.59.24-1.13.56-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87a.48.48 0 0 0 .12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.26.41.48.41h3.84c.24 0 .44-.17.48-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 15.6 12 3.6 3.6 0 0 1 12 15.6z' />
	</svg>
);

const Services = ({ title, dark, id }) => {
	const classes = useStyles();
	return (
		<div className={`${classes.section} ${dark && classes.sectiondark}`}>
			<div className={classes.sectioncontent} id={id}>
				<Container>
					<Typography className={classes.title} variant='h3'>
						{title}{" "}
					</Typography>
					<div className={classes.textIntro}>
						<p>
							Realizo proyectos de múltiples aspectos, te brindo
							mucho más que una plataforma, trabajo junto a ti, y
							te doy todos los recursos necesarios para que tu
							negocio crezca y se desarrolle. Echa un vistazo aquí
							debajo a los servicios que ofrezco, con los que
							puedo ayudarte.
						</p>
					</div>

					<Grid container spacing={3}>
						<Grid item xs={12} sm={12} md={4}>
							<div className='card-container'>
								<div className='card'>
									<div className='card--display'>
										<BrushOutline
											className={classes.iconService}
										/>
										<h2>Diseño</h2>
									</div>
									<div className='card--hover'>
										<h2>Diseño</h2>
										<p>
											La cara de su empresa es su carta
											más fuerte es por eso que trabajo en
											la identidad corporativa de su
											empresa potenciando la marca. Desde
											la creación de un logotipo acorde a
											sus necesidades, papeleria básica,
											banners, flyer, gigantografias,
											redes sociales, etc.
										</p>
									</div>
									<div className='card--border'></div>
								</div>
							</div>
						</Grid>
						<Grid item xs={12} sm={12} md={4}>
							<div className='card-container'>
								<div className='card'>
									<div className='card--display'>
										<LaptopSvg
											className={classes.iconService}
										/>
										<h2>Desarrollo web</h2>
									</div>
									<div className='card--hover'>
										<h2>Desarrollo web</h2>
										<p>
											Trabajo dedicadamente en el Diseño y
											Desarrollo páginas web
											personalizadas con un estilo
											exclusivo y minimalista. Adaptable a
											dispositivos móviles, que le da
											frescura al branding de tu empresa a
											través de una experiencia que marca
											la diferencia.
										</p>
									</div>
									<div className='card--border'></div>
								</div>
							</div>
						</Grid>
						<Grid item xs={12} sm={12} md={4}>
							<div className='card-container'>
								<div className='card'>
									<div className='card--display'>
										<SettingsSvg
											className={classes.iconService}
										/>
										<h2>Progressive web app (PWA)</h2>
									</div>
									<div className='card--hover'>
										<h2>Progressive web app (PWA)</h2>
										<p>
											Es importante poder dar una solución
											tecnológica adecuada a sus
											necesidades, partiendo del
											conocimiento de su negocio y
											procesos internos, hasta llegar a la
											puesta en funcionamiento en un
											ambiente productivo.
										</p>
									</div>
									<div className='card--border'></div>
								</div>
							</div>
						</Grid>
					</Grid>
				</Container>
			</div>
		</div>
	);
};

const useStyles = makeStyles((theme) => ({
	section: {
		minHeight: "100vh",
		padding: "50px 10px",
		[theme.breakpoints.down("sm", "md")]: {
			padding: "50px 0px",
		},
	},
	sectiondark: {
		background: "#000d20",
		color: "#fff",
	},
	title: {
		color: "#000d20",
		margin: "0px auto",
		marginBottom: "50px",
		fontWeight: "bold",
	},
	textIntro: {
		marginBottom: "50px",
		fontSize: "16px",
		color: "#333",
		fontWeight: "500",
	},
	iconService: {
		fontSize: "80px",
		color: "#009fe3",
		width: "50px",
		height: "50px",
	},
}));

export default Services;
