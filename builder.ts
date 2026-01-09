class Car {
	private _engine: string = '';
	private _body: string = '';
	private _wheels: string = '';

	setEngine(engine: string) { this._engine = engine; }
	setBody(body: string) { this._body = body; }
	setWheels(wheels: string) { this._wheels = wheels; }
}

interface CarBuilder {
	buildEngine(): void;
	buildBody(): void;
	buildWheels(): void;
	getResult(): Car;
}

class RacingCarBuilder implements CarBuilder {
	private _car: Car;

	constructor() { this._car = new Car; }
	buildEngine(): void { this._car.setEngine('Мощный мотор'); }
	buildBody(): void { this._car.setBody('Купе'); }
	buildWheels(): void { this._car.setWheels('18 колёса'); }
	getResult(): Car { return this._car; }
}

class DirectorCar {
	private _builder: CarBuilder;
	constructor(builder: CarBuilder) {
		this._builder = builder;
	}

	constructCar(): void {
		this._builder.buildBody();
		this._builder.buildEngine();
		this._builder.buildWheels();
	}
}

const racingCarBuilder = new RacingCarBuilder;
const directorCar = new DirectorCar(racingCarBuilder);

directorCar.constructCar();
console.log(racingCarBuilder.getResult());
