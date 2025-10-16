import { Service } from "typedi";
import { exec } from "child_process";

@Service()
export class RobotManager {
    private publishers: Map<string, any> = new Map<string, any>();
    private nh: any;

    get node(){
        return this.nh;
    }

    findTopic(topic: string, type: any | undefined): any {
        if(!this.publishers.has(topic)) {
            this.publishers.set(topic, this.nh.advertise(`/${topic}`, type))
            return this.publishers.get(topic);
        }
        return this.publishers.get(topic);
   }

    identify(robotId: number) {
        if (robotId == 0) {
            this.sendCommand(2);
        } else if (robotId == 1) {
            this.sendCommand(3);
        }
    }

    startMission() {
        this.sendCommand(0);
    }

    endMission() {
        this.sendCommand(1);
    }

    sendCommand(command: number) {
        console.log(`rostopic pub /serv_com std_msgs/Int32 ${command.toString()}`);
        const shell_command = exec(`rostopic pub /serv_com std_msgs/Int32 ${command.toString()}` , (err, stdout, stderr) => {
            if (err) {
                console.log(err);
            }
            console.log(stdout);
            console.log(stderr);
        });
        setInterval(() => {
            shell_command.kill('SIGINT');
        }, 2000);
    }
}
