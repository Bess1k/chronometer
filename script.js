import { Chronometer } from './classes/chronometer_class.js';


/**
/*	Point d'entrée du programme
/*
/*	Crée le chronomètre et connecte les boutons
 */
document.addEventListener("DOMContentLoaded", () => {

	const chrono = new Chronometer("display");

	document.getElementById("start").addEventListener("click", () => {
		chrono.start();
	});

	document.getElementById("pause").addEventListener("click", () => {
		chrono.pause();
	});

	document.getElementById("reset").addEventListener("click", () => {
		chrono.reset();
	});

});
