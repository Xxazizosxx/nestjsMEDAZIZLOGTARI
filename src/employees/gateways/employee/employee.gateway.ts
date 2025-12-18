import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({ cors: { origin: '*' } })
export class EmployeeGateway {
  @WebSocketServer()
  server: Server;

  sendAlert(name: string) {
    this.server.emit('salaryAlert', { message: `Alerte! ${name} dépasse 4000 DT.` });
  }
}