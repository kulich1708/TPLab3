interface Sport {
	start(): void;
}

class Hockey implements Sport {
	start(): void {
		console.log('Hockey game started');
	}
}

class Football implements Sport {
	start(): void {
		console.log('Footbal game started');
	}
}

abstract class SportFactory {
	abstract create(): Sport;
	startGame(): void {
		this.create().start();
	}
}
class HockeyFactory extends SportFactory {
	override create(): Sport {
		return new Hockey;
	}
}
class FootbalFactory extends SportFactory {
	override create(): Sport {
		return new Football;
	}
}

const hockeyFactory = new HockeyFactory;
hockeyFactory.startGame();