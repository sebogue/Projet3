import { Injectable } from '@angular/core';
import { Observable, Subscriber } from 'rxjs';
import { io, Socket } from 'socket.io-client';
import { environment } from 'src/environments/environment';
import { MissionLog } from '../class/MissionLog';

@Injectable({
  providedIn: 'root'
})
export class SocketManagerService {
  socket: Socket;
  constructor() { 
    this.socket = io(environment.serverUrl, { transports: ['websocket'], upgrade: true });
  }
  disconnect() {
    this.socket.disconnect();
  }
  on<T>(event: string, action: (data: T) => void): void {
    this.socket.on(event, action);
  }
  send<T>(event: string, data?: T): void {
    this.socket.emit(event,  data);
  }
  createObserver(event: string): Observable<any> {
    return new Observable(sub => {
        this.createSubscriberOnEvent(sub, event);
        return () => {};
    });
  }
  private createSubscriberOnEvent(sub: Subscriber<any>, event: string): void {
    this.on(event, (payload) => { sub.next(payload); });
  }
}
