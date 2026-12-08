import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import { Timeline } from "@material-ui/lab";
import TimelineItem from "@material-ui/lab/TimelineItem";
import TimelineSeparator from "@material-ui/lab/TimelineSeparator";
import TimelineConnector from "@material-ui/lab/TimelineConnector";
import TimelineContent from "@material-ui/lab/TimelineContent";
import TimelineOppositeContent from "@material-ui/lab/TimelineOppositeContent";
import TimelineDot from "@material-ui/lab/TimelineDot";
import Paper from "@material-ui/core/Paper";
import Typography from "@material-ui/core/Typography";

const UtensilsSvg = () => (
	<svg
		viewBox='0 0 24 24'
		width='20'
		height='20'
		fill='currentColor'
		aria-hidden='true'
	>
		<path d='M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z' />
	</svg>
);

const LaptopSvg = () => (
	<svg
		viewBox='0 0 24 24'
		width='20'
		height='20'
		fill='currentColor'
		aria-hidden='true'
	>
		<path d='M20 18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z' />
	</svg>
);

const BedSvg = () => (
	<svg
		viewBox='0 0 24 24'
		width='20'
		height='20'
		fill='currentColor'
		aria-hidden='true'
	>
		<path d='M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z' />
	</svg>
);

const RepeatSvg = () => (
	<svg
		viewBox='0 0 24 24'
		width='20'
		height='20'
		fill='currentColor'
		aria-hidden='true'
	>
		<path d='M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z' />
	</svg>
);

const Experiencia = ({ title, dark, id }) => {
	const classes = useStyles();
	return (
		<div
			className={`${classes.section} ${dark ? classes.sectiondark : ""}`}
		>
			<div className={classes.sectioncontent} id={id}>
				<Typography variant='h3'>{title}</Typography>

				<Timeline align='alternate'>
					<TimelineItem>
						<TimelineOppositeContent>
							<Typography variant='body2' color='textSecondary'>
								9:30 am
							</Typography>
						</TimelineOppositeContent>
						<TimelineSeparator>
							<TimelineDot>
								<UtensilsSvg />
							</TimelineDot>
							<TimelineConnector />
						</TimelineSeparator>
						<TimelineContent>
							<Paper elevation={3} className={classes.paper}>
								<Typography variant='h6' component='h1'>
									Eat
								</Typography>
								<Typography>
									Because you need strength
								</Typography>
							</Paper>
						</TimelineContent>
					</TimelineItem>
					<TimelineItem>
						<TimelineOppositeContent>
							<Typography variant='body2' color='textSecondary'>
								10:00 am
							</Typography>
						</TimelineOppositeContent>
						<TimelineSeparator>
							<TimelineDot color='primary'>
								<LaptopSvg />
							</TimelineDot>
							<TimelineConnector />
						</TimelineSeparator>
						<TimelineContent>
							<Paper elevation={3} className={classes.paper}>
								<Typography variant='h6' component='h1'>
									Code
								</Typography>
								<Typography>
									Because it&apos;s awesome!
								</Typography>
							</Paper>
						</TimelineContent>
					</TimelineItem>
					<TimelineItem>
						<TimelineSeparator>
							<TimelineDot color='primary' variant='outlined'>
								<BedSvg />
							</TimelineDot>
							<TimelineConnector
								className={classes.secondaryTail}
							/>
						</TimelineSeparator>
						<TimelineContent>
							<Paper elevation={3} className={classes.paper}>
								<Typography variant='h6' component='h1'>
									Sleep
								</Typography>
								<Typography>Because you need rest</Typography>
							</Paper>
						</TimelineContent>
					</TimelineItem>
					<TimelineItem>
						<TimelineSeparator>
							<TimelineDot color='secondary'>
								<RepeatSvg />
							</TimelineDot>
						</TimelineSeparator>
						<TimelineContent>
							<Paper elevation={3} className={classes.paper}>
								<Typography variant='h6' component='h1'>
									Repeat
								</Typography>
								<Typography>
									Because this is the life you love!
								</Typography>
							</Paper>
						</TimelineContent>
					</TimelineItem>
				</Timeline>
			</div>
		</div>
	);
};

const useStyles = makeStyles((theme) => ({
	section: {
		minHeight: "100vh",
	},
	sectiondark: {
		background: "#0b1c39",
		color: "#fff",
	},
	sectioncontent: {
		width: "100%",
	},
	paper: {
		padding: "6px 16px",
	},
	secondaryTail: {},
}));

export default Experiencia;
