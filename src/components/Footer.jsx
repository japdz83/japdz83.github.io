import React from "react";
import { Container, makeStyles, Typography } from "@material-ui/core";
import imgFooter from "../img/logo-footer.png";
import HeartIcon from "./icons/HeartIcon";

const Footer = ({ dark }) => {
	const classes = useStyles();
	return (
		<footer className='parallax-section' id='parallax2'>
			<div
				className={`${classes.section} ${dark ? classes.sectiondark : ""}`}
			>
				<Container>
					<div className={classes.footerTitle}>
						<img src={imgFooter} alt='LogoFooter' />
					</div>
					<Typography component='div' className={classes.textFooter}>
						Diseñado y Desarrollado con{" "}
						<HeartIcon className={classes.footerIcon} /> por Johan
						Prado. Copyright © 2021. All Rights Reserved.
					</Typography>
				</Container>
			</div>
		</footer>
	);
};

const useStyles = makeStyles((theme) => ({
	section: {
		minHeight: "20vh",
		padding: "30px 0px",
		textAlign: "center",
	},
	sectiondark: {
		background: "#000d20",
		color: "#fff",
	},
	footerTitle: {
		color: "#fff",
		"& img": {
			width: "5%",
			[theme.breakpoints.down("sm", "md")]: {
				width: "20%",
			},
		},
	},
	textFooter: {
		color: "#fff",
		fontSize: "14px",
		fontWeight: "500",
		padding: "10px",
		marginTop: "10px",
	},
	footerIcon: {
		width: "22px",
		height: "22px",
		paddingTop: "5px",
	},
}));

export default Footer;
