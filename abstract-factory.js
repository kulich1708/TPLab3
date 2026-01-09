"use strict";
class HockeyJudge {
    greeting() {
        console.log('Привет, я хоккейный судья');
    }
}
class FootbalJudge {
    greeting() {
        console.log('Привет, я футбольный судья');
    }
}
class HockeyPlayer {
    greeting() {
        console.log('Привет, я хоккейный игрок');
    }
}
class FootbalPlayer {
    greeting() {
        console.log('Привет, я футбольный игрок');
    }
}
class HockeyParticipantsFactory {
    createJudge() {
        return new HockeyJudge;
    }
    createPlayer() {
        return new HockeyPlayer;
    }
}
class FootbalParticipantsFactory {
    createJudge() {
        return new FootbalJudge;
    }
    createPlayer() {
        return new FootbalPlayer;
    }
}
class Application {
    constructor(participantsFactory) {
        this._judge = participantsFactory.createJudge();
        this._player = participantsFactory.createPlayer();
    }
    info() {
        this._judge.greeting();
        this._player.greeting();
    }
}
const app1 = new Application(new HockeyParticipantsFactory);
const app2 = new Application(new FootbalParticipantsFactory);
app1.info();
console.log();
app2.info();
