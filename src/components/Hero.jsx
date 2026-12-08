import React, { useEffect, useState } from "react";
import { Container, Grid, makeStyles } from "@material-ui/core";
import heroImg from "../img/img-intro-web.png";

const phrases = [
	"Bienvenidos",
	"Soy Johan Prado",
	"y soy Desarrollador FrontEnd",
];

const TypewriterText = ({
	texts = phrases,
	typingSpeed = 45,
	deletingSpeed = 25,
	delayBetweenTexts = 1000,
	cursorColor = "#009fe3",
	textStyle = {},
}) => {
	const [textIndex, setTextIndex] = useState(0);
	const [displayedText, setDisplayedText] = useState("");
	const [isDeleting, setIsDeleting] = useState(false);

	useEffect(() => {
		const currentFullText = texts[textIndex] || "";
		let timer;

		if (!isDeleting && displayedText.length < currentFullText.length) {
			timer = setTimeout(() => {
				setDisplayedText(
					currentFullText.slice(0, displayedText.length + 1),
				);
			}, typingSpeed);
		} else if (
			!isDeleting &&
			displayedText.length === currentFullText.length
		) {
			timer = setTimeout(() => {
				setIsDeleting(true);
			}, delayBetweenTexts);
		} else if (isDeleting && displayedText.length > 0) {
			timer = setTimeout(() => {
				setDisplayedText(
					currentFullText.slice(0, displayedText.length - 1),
				);
			}, deletingSpeed);
		} else if (isDeleting && displayedText.length === 0) {
			setIsDeleting(false);
			setTextIndex((prev) => (prev + 1) % texts.length);
		}

		return () => clearTimeout(timer);
	}, [
		displayedText,
		isDeleting,
		textIndex,
		texts,
		typingSpeed,
		deletingSpeed,
		delayBetweenTexts,
	]);

	return (
		<div className='react-typewriter-text-wrap' style={textStyle}>
			<span>{displayedText}</span>
			<span
				aria-hidden='true'
				style={{
					color: cursorColor,
					fontWeight: 400,
					marginLeft: "2px",
				}}
			>
				|
			</span>
		</div>
	);
};

const Hero = ({ dark, id }) => {
	const classes = useStyles();
	return (
		<section className='parallax-section' id='parallax'>
			<div className={classes.sectioncontent} id={id}>
				<Container>
					<Grid container spacing={0}>
						<Grid item xs={12} sm={6} md={6}>
							<TypewriterText
								textStyle={{
									fontSize: "3rem",
									fontWeight: "700",
									color: "white",
								}}
								cursorColor='#009fe3'
								texts={phrases}
								typingSpeed={35}
								deletingSpeed={20}
								delayBetweenTexts={1000}
							/>
						</Grid>
						<Grid item xs={12} sm={6} md={6}>
							<div className={classes.wrapperImg}>
								<img
									className='heroImg'
									src={heroImg}
									alt='Hero Img'
								/>
							</div>
						</Grid>
					</Grid>
				</Container>
			</div>
		</section>
	);
};

const useStyles = makeStyles((theme) => ({
	section: {
		minHeight: "100vh",
		padding: "70px 0px",
	},
	sectiondark: {
		background: "#000d20",
		color: "#fff",
	},
	sectioncontent: {
		width: "100%",
	},
	wrapperImg: {
		padding: "10px",
		marginTop: "30px",
		[theme.breakpoints.down("sm", "md")]: {
			marginTop: "5px",
		},
	},
}));

export default Hero;
