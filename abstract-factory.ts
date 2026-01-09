interface Judge {
	greeting(): void;
}

class HockeyJudge implements Judge {
	greeting(): void {
		console.log('Привет, я хоккейный судья');
	}
}

class FootbalJudge implements Judge {
	greeting(): void {
		console.log('Привет, я футбольный судья');
	}
}

interface Player {
	greeting(): void;
}

class HockeyPlayer implements Player {
	greeting(): void {
		console.log('Привет, я хоккейный игрок');
	}
}

class FootbalPlayer implements Player {
	greeting(): void {
		console.log('Привет, я футбольный игрок');
	}
}

interface ParticipantsFactory {
	createJudge(): Judge;
	createPlayer(): Player;
}

class HockeyParticipantsFactory implements ParticipantsFactory {
	createJudge(): Judge {
		return new HockeyJudge;
	}
	createPlayer(): Player {
		return new HockeyPlayer;
	}
}
class FootbalParticipantsFactory implements ParticipantsFactory {
	createJudge(): Judge {
		return new FootbalJudge;
	}
	createPlayer(): Player {
		return new FootbalPlayer;
	}
}

class Application {
	private _judge;
	private _player;

	constructor(participantsFactory: ParticipantsFactory) {
		this._judge = participantsFactory.createJudge();
		this._player = participantsFactory.createPlayer();
	}

	info(): void {
		this._judge.greeting();
		this._player.greeting();
	}
}

const app1 = new Application(new HockeyParticipantsFactory);
const app2 = new Application(new FootbalParticipantsFactory);

app1.info();
console.log();
app2.info();