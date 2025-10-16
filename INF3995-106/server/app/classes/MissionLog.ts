import { MapLog } from './MapLog'
import { IdGenerator } from './id-generator';

enum State{
    start    = "starting",
    mission  = "running",
    complete = "completed"
}

export class MissionLog {
    constructor(private date?:string, private missionId?:string, private time?:number, private robotId?:number,
                private isSimulation?:boolean, private distance?:number, private map?:MapLog, private state?:State) 
    {
        this.missionId = IdGenerator.generateId();
    }

    get mission(){
        return {
            missiondId:this.missionId,
            date:this.date,
            time:this.time,
            robotId:this.robotId,
            isSimulation:this.isSimulation,
            distance:this.distance,
            map:this.map,
            state:this.state
        };
    }

}