import {
  Injectable,
  LoggerService as NestLoggerService,
  Scope,
} from '@nestjs/common';

@Injectable({ scope: Scope.TRANSIENT })
export class LoggerService implements NestLoggerService {
  private context?: string;

  setContext(context: string) {
    this.context = context;
  }

  log(message: string) {
    console.log(`[${this.context ?? 'App'}] ${message}`);
  }

  error(message: string, trace?: string) {
    console.error(`[${this.context ?? 'App'}] ${message}`, trace ?? '');
  }

  warn(message: string) {
    console.warn(`[${this.context ?? 'App'}] ${message}`);
  }

  debug(message: string) {
    console.debug(`[${this.context ?? 'App'}] ${message}`);
  }
}
