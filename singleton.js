"use strict";
class Logger {
    constructor() { }
    static get instance() {
        if (Logger._instance === null) {
            Logger._instance = new Logger;
        }
        return Logger._instance;
    }
    log(message) {
        console.log('Log: ', message);
    }
}
Logger._instance = null;
const logger1 = Logger.instance;
const logger2 = Logger.instance;
logger1.log('Сообщение 1');
logger2.log('Сообщение 2');
console.log('logger1 это тоже самое, что и logger2? ', logger1 === logger2);
