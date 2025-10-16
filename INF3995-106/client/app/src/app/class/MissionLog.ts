import { MapLog } from './MapLog'

enum State{
    start    = "starting",
    mission  = "running",
    complete = "completed"
}

export class MissionLog {
    constructor(public date:string, public missionId:string, public time:number, public robotId:number,
                public isSimulation:boolean, public distance:number, public map:MapLog, public state:State) 
    {}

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