import * as http from 'http';
import * as io from 'socket.io';
import { RobotManager } from '@app/services/robot/robot.manager.service';
import { Service } from 'typedi';
import { DbManagerService } from '../DB/DB.manager.service';
import { MissionLog } from '@app/classes/MissionLog';

@Service()
export class SocketManager {
    sio: io.Server;
    
    constructor(private robotManager: RobotManager, private DbManager: DbManagerService) {this.robotManager}

    set server(server: http.Server) {
        this.sio = new io.Server(server, { cors: { origin: '*', methods: ['GET', 'POST'] }, maxHttpBufferSize: 1e8 });
    }
    handleSockets(): void {
        this.sio.on('connection', async (socket) => {
            socket.on('start', ()=>{
                console.log("starting the mission !");
                //this.robotManager.startMission();
                // Question: l'heure du debut sur le client ou le serveur ?
                const date = new Date();
                this.DbManager.insert(new MissionLog(date.toLocaleString('fr', {timeZone: "America/montreal"})));
            })
            socket.on('end', ()=>{
                console.log("ending the mission !");
               // this.robotManager.endMission();
                // TODO mettre la mission actuelle dans la DB
            })
            socket.on('identify', (robotId: number)=>{
                console.log(`identifying robot ${robotId}`);
                this.robotManager.identify(robotId);
            })
            socket.on('fetchMission', async (field_name:string)=>{
                console.log('fetching past missions');
                socket.emit('fetchMission', await this.DbManager.find(field_name));
            })
        });
    }
}
