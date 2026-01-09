"use strict";
class Hockey {
    start() {
        console.log('Hockey game started');
    }
}
class Football {
    start() {
        console.log('Footbal game started');
    }
}
class SportFactory {
    startGame() {
        this.create().start();
    }
}
class HockeyFactory extends SportFactory {
    create() {
        return new Hockey;
    }
}
class FootbalFactory extends SportFactory {
    create() {
        return new Football;
    }
}
const hockeyFactory = new HockeyFactory;
hockeyFactory.startGame();
