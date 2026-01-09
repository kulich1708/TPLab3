class Logger {
	private static _instance: Logger | null = null;
	private constructor() { }
	public static get instance(): Logger {
		if (Logger._instance === null) {
			Logger._instance = new Logger;
		}
		return Logger._instance;
	}
	public log(message: string): void {
		console.log('Log: ', message);
	}
}

const logger1 = Logger.instance;
const logger2 = Logger.instance;
logger1.log('Сообщение 1');
logger2.log('Сообщение 2');

console.log('logger1 это тоже самое, что и logger2? ', logger1 === logger2);