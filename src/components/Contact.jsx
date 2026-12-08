import React from "react";
import {
	Container,
	Grid,
	makeStyles,
	Typography,
	Card,
	CardContent,
} from "@material-ui/core";

import imgContact from "../img/Img-Contact.png";
import PhoneIcon from "./icons/PhoneIcon";
import WhatsappIcon from "./icons/WhatsappIcon";
import EmailIcon from "./icons/EmailIcon";
import GithubIcon from "./icons/GithubIcon";
import LinkedinIcon from "./icons/LinkedinIcon";

const Contact = ({ title, dark, id }) => {
	const classes = useStyles();

	return (
		<div
			className={`${classes.section} ${dark ? classes.sectiondark : ""}`}
		>
			<div className={classes.sectioncontent} id={id}>
				<Container>
					<Typography className={classes.titleContact} variant='h3'>
						{title}
					</Typography>
					<Grid container spacing={3}>
						<Grid item xs={12} sm={12} md={6}>
							<Card className={classes.contentCard}>
								<CardContent>
									<Typography
										variant='h5'
										component='h2'
										className={classes.titleCard}
									>
										¿INTERESADO EN QUE TRABAJEMOS JUNTOS?
									</Typography>
									<Typography className={classes.textIntro}>
										Puede contactarme por alguna de estas
										vias, haga las preguntas necesarias y
										coloque un poco de información acerca de
										su proyecto, por favor, espere que
										pronto le responderé, muchas gracias.
									</Typography>

									<div className={classes.contactList}>
										<a
											target='_blank'
											rel='noreferrer'
											href='mailto:japdz83@gmail.com'
											className={classes.contactItem}
										>
											<EmailIcon
												className={
													classes.contactsIcons
												}
											/>
											<span>japdz83@gmail.com</span>
										</a>

										<button
											type='button'
											className={classes.contactItem}
										>
											<PhoneIcon
												className={
													classes.contactsIcons
												}
											/>
											<span>+58 412 9384903</span>
										</button>

										<a
											target='_blank'
											rel='noreferrer'
											href='https://wa.me/584129384903?text=Hola%20en%20que%20te%20puedo%20ayudar'
											className={classes.contactItem}
										>
											<WhatsappIcon
												className={
													classes.contactsIcons
												}
											/>
											<span>WhatsApp</span>
										</a>

										<a
											target='_blank'
											rel='noreferrer'
											href='https://www.linkedin.com/in/johan-prado-74631b25/'
											className={classes.contactItem}
										>
											<LinkedinIcon
												className={
													classes.contactsIcons
												}
											/>
											<span>Linkedin</span>
										</a>

										<a
											target='_blank'
											rel='noreferrer'
											href='https://github.com/japdz83'
											className={classes.contactItem}
										>
											<GithubIcon
												className={
													classes.contactsIcons
												}
											/>
											<span>GitHub</span>
										</a>
									</div>
								</CardContent>
							</Card>
						</Grid>
						<Grid item xs={12} sm={12} md={6}>
							<div className={classes.wrapperImg}></div>
							<img
								className='imgContact'
								src={imgContact}
								alt='Hero Img'
							/>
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
		padding: "50px 20px",
	},
	sectiondark: {
		background: "#000d20",
		color: "#fff",
	},
	sectioncontent: {
		width: "100%",
	},
	titleContact: {
		marginBottom: "20px",
		color: "#000d20",
		fontWeight: "bold",
	},
	contentCard: {
		padding: "30px",
		marginTop: "30px",
	},
	titleCard: {
		marginBottom: "20px",
		fontWeight: "bold",
		fontSize: "30px",
		color: "#000d20",
	},
	textIntro: {
		fontSize: "16px",
		color: "#000",
		lineHeight: "1.5",
		margin: "10px 0px",
	},
	wrapperImg: {
		padding: "10px",
		width: "100%",
		[theme.breakpoints.down("sm", "md")]: {
			marginTop: "5px",
		},
	},
	contactList: {
		display: "flex",
		flexDirection: "column",
		alignItems: "flex-start",
		marginTop: "12px",
	},
	contactItem: {
		display: "inline-flex",
		alignItems: "center",
		gap: "10px",
		padding: "10px 20px",
		borderRadius: "35px",
		margin: "7px 0px",
		border: "1px solid #009fe3",
		backgroundColor: "transparent",
		color: "#009fe3",
		fontFamily: "inherit",
		fontSize: "0.875rem",
		fontWeight: 500,
		lineHeight: 1.75,
		textTransform: "uppercase",
		textDecoration: "none",
		cursor: "pointer",
		transition:
			"background-color 150ms cubic-bezier(0.4, 0, 0.2, 1), border-color 150ms cubic-bezier(0.4, 0, 0.2, 1)",
		"&:hover": {
			backgroundColor: "rgba(0, 159, 227, 0.08)",
			borderColor: "#0070a0",
		},
	},
	contactsIcons: {
		color: "#009fe3",
		width: "22px",
		height: "22px",
	},
}));

export default Contact;
