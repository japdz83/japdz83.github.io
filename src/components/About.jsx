import React from "react";
import { Button, Card, makeStyles, Typography } from "@material-ui/core";
import Grid from "@material-ui/core/Grid";

import aboutImg from "../img/Japdz_doble-exposure.jpg";
import pdf from "../img/CV-JohanPrado.pdf";
import DownloadOutline from "./icons/DownloadOutline";

const UserCircleSvg = ({ className }) => (
	<svg
		className={className}
		viewBox='0 0 24 24'
		fill='currentColor'
		aria-hidden='true'
	>
		<path d='M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 4a3.5 3.5 0 1 1-3.5 3.5A3.5 3.5 0 0 1 12 6zm0 14a7.96 7.96 0 0 1-5.32-2.04 5.95 5.95 0 0 1 10.64 0A7.96 7.96 0 0 1 12 20z' />
	</svg>
);

const About = ({ title, dark, id }) => {
	const classes = useStyles();
	return (
		<div className={`${classes.section} ${dark && classes.sectiondark}`}>
			<div className={classes.sectioncontent} id={id}>
				<Card className={classes.paper}>
					<Grid container spacing={3}>
						<Grid item xs={12} sm={12} md={6}>
							<UserCircleSvg className={classes.iconColor} />
							<Typography
								variant='h3'
								className={classes.aboutTitle}
							>
								{title}
							</Typography>
							<div className={classes.aboutText}>
								Hola gusto en saludarte, soy diseñador gráfico
								con más de 9 años de experiencia, dedicado al
								diseño personalizado, pero mi gusto y pasión por
								la tecnología me llevo al Desarrollo Web con más
								de 4 años de experiencia con dominio en las
								tecnologías: Html 5, Css 3, Javascript,
								desarrollo web responsivo, entre otros, toda mi
								vida ligado al mundo del arte y la tecnología.
								Actualmente colaboro con Startups y Agencias a
								los que ofrezco un servicio de calidad en el
								diseño y desarrollo de páginas web.
							</div>

							<a
								href={pdf}
								download
								className={classes.descargarcv}
								style={{
									display: "inline-flex",
									alignItems: "center",
									gap: "8px",
									textDecoration: "none",
								}}
							>
								<DownloadOutline
									className={classes.iconDownload}
								/>
								<span>Descargar CV</span>
							</a>
						</Grid>
						<Grid item xs={12} sm={12} md={6}>
							<img
								className={classes.imgAbout}
								src={aboutImg}
								alt='About IMG'
							/>
						</Grid>
					</Grid>
				</Card>
			</div>
		</div>
	);
};

const useStyles = makeStyles((theme) => ({
	section: {
		minHeight: "100vh",
		paddingTop: "50px",
		padding: "50px 20px",
		[theme.breakpoints.down("sm", "md")]: {
			padding: "50px 0px",
		},
	},
	sectiondark: {
		background: "#000d20",
		color: "#fff",
	},
	sectioncontent: {
		maxWidth: "70vw",
		margin: "0 auto",
		[theme.breakpoints.down("sm", "md")]: {
			maxWidth: "90vw",
		},
	},
	paper: {
		padding: "50px",
		textAlign: "center",
		color: theme.palette.text.secondary,
		backgroundColor: "#fff",
	},
	imgAbout: {
		[theme.breakpoints.down("sm")]: {
			maxWidth: "100%",
			padding: "0px",
		},
		margin: "0 auto",
		padding: "0px 30px",
		borderRadius: "5px",
		maxWidth: "100%",
		height: "auto",
	},
	iconColor: {
		color: "#009fe3",
		width: "100px",
		height: "100px",
		marginTop: "20px",
		marginBottom: "30px",
	},
	aboutTitle: {
		color: "#000d20",
		margin: "15px auto",
		fontWeight: "bold",
	},
	aboutText: {
		[theme.breakpoints.down("sm", "md")]: {
			padding: "15px 0px",
			textAlign: "center",
			margin: "0px auto",
		},
		margin: "20px auto",
		maxWidth: "80%",
		textAlign: "justify",
		padding: "15px 0px",
		fontSize: "16px",
		fontWeight: "500",
	},
	descargarcv: {
		position: "relative",
		backgroundColor: "#009fe3",
		padding: "10px 20px",
		cursor: "pointer",
		left: "0",
		color: "#fff",
		"&:hover": {
			backgroundColor: "#0070a0 ",
			color: "#fff ",
		},
		"& a": {
			color: "#fff ",
			textDecoration: "none",
		},
	},
	iconDownload: {
		color: "#fff",
		border: "#fff",
		width: "25px",
		height: "25px",
	},
}));

export default About;
