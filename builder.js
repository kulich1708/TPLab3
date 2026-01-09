"use strict";
class Car {
    constructor() {
        this._engine = '';
        this._body = '';
        this._wheels = '';
    }
    setEngine(engine) { this._engine = engine; }
    setBody(body) { this._body = body; }
    setWheels(wheels) { this._wheels = wheels; }
}
class RacingCarBuilder {
    constructor() { this._car = new Car; }
    buildEngine() { this._car.setEngine('Мощный мотор'); }
    buildBody() { this._car.setBody('Купе'); }
    buildWheels() { this._car.setWheels('18 колёса'); }
    getResult() { return this._car; }
}
class DirectorCar {
    constructor(builder) {
        this._builder = builder;
    }
    constructCar() {
        this._builder.buildBody();
        this._builder.buildEngine();
        this._builder.buildWheels();
    }
}
const racingCarBuilder = new RacingCarBuilder;
const directorCar = new DirectorCar(racingCarBuilder);
directorCar.constructCar();
console.log(racingCarBuilder.getResult());
