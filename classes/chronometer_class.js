export class Chronometer
{
	#hours;
	#minutes;
	#seconds;

	#intervalId;

	#elDisplay;



	/**
	/*	Constructeur du chronomètre
	/*
	/*	Initialise le temps à zéro
	/*	Prépare aussi l'élément HTML pour l'affichage
	/*
	/*	@param String strDisplayId id de la div qui montre le temps
	/*	@return void
	 */
	constructor(strDisplayId)
	{
		this.#elDisplay = document.getElementById(strDisplayId);

		this.#hours = 0;
		this.#minutes = 0;
		this.#seconds = 0;

		this.#intervalId = null;

		this.render();
	}



	/**
	/*	Démarre le chronomètre
	/*
	/*	Crée un interval qui appelle tick() chaque seconde
	/*
	/*	@return void
	 */
	start()
	{
		// évite plusieurs intervalles en même temps
		if (this.#intervalId !== null) return;

		this.#intervalId = setInterval(() => {
			this.tick();
		}, 1000);
	}



	/**
	/*	Met le chronomètre en pause
	/*
	/*	Supprime l'interval actif
	/*
	/*	@return void
	 */
	pause()
	{
		if (this.#intervalId === null) return;

		clearInterval(this.#intervalId);

		this.#intervalId = null;
	}



	/**
	/*	Réinitialise le chronomètre
	/*
	/*	Arrête le temps et remet tout à zéro
	/*
	/*	@return void
	 */
	reset()
	{
		this.pause();

		this.#hours = 0;
		this.#minutes = 0;
		this.#seconds = 0;

		this.render();
	}



	/**
	/*	Appelé chaque seconde
	/*
	/*	Augmente les secondes
	/*	Si 60 secondes → +1 minute
	/*	Si 60 minutes → +1 heure
	/*
	/*	@return void
	 */
	tick()
	{
		this.#seconds++;

		if (this.#seconds >= 60)
		{
			this.#seconds = 0;
			this.#minutes++;
		}

		if (this.#minutes >= 60)
		{
			this.#minutes = 0;
			this.#hours++;
		}

		this.render();
	}



	/**
	/*	Formate le temps pour l'affichage
	/*
	/*	Exemple : 01:05:09
	/*
	/*	@return String temps formaté
	 */
	formatTime()
	{
		const hh = String(this.#hours).padStart(2, "0");
		const mm = String(this.#minutes).padStart(2, "0");
		const ss = String(this.#seconds).padStart(2, "0");

		return `${hh}:${mm}:${ss}`;
	}



	/**
	/*	Met à jour l'affichage HTML
	/*
	/*	Écrit le temps dans la div
	/*
	/*	@return void
	 */
	render()
	{
		this.#elDisplay.textContent = this.formatTime();
	}
}
