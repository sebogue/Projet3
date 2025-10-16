import { Component, OnDestroy, OnInit } from '@angular/core';
import { RobotService } from '../../services/robot.service'; // Import the service
import { SocketManagerService } from '../../services/socket-manager.service';
import { Robot } from 'src/app/class/robot';
import { MissionLog } from 'src/app/class/MissionLog';
import { Subscription } from 'rxjs';
@Component({
  selector: 'app-robot-dashboard',
  templateUrl: './robot-dashboard.component.html',
  styleUrls: ['./robot-dashboard.component.css'],
})
export class RobotDashboardComponent implements OnInit, OnDestroy {
  missionStarted: boolean = false;
  robots: Robot[] = [];
  selectedRobots: Robot[] = [];
  filter: string = "date"; // TODO
  previousMission: MissionLog[] = [];
  public missionSub: Subscription | undefined;

  constructor(private robotService: RobotService, 
              private socketService: SocketManagerService, 
              ) {} 

  ngOnInit() {
    this.robots = this.robotService.getRobots();
    this.missionSub = this.socketService.createObserver('fetchMission')
      .subscribe((prevMission:MissionLog[])=>{this.previousMission = prevMission})
  }
  ngOnDestroy(): void {
    this.missionSub?.unsubscribe();
  }

  onUpdateClick(robot: any): void {
    // Logic to identify the robot goes here
    alert(`Updating Robot ${robot.id}`);
  }

  onReturnClick(robot: any): void {
    // Logic to identify the robot goes here
    alert(`Returning Robot ${robot.id}`);
  }

  // Handle robot selection
  update(robot: any, event: any): void {
    if (event.target.checked) {
      // Add the selected robot to the array
      this.selectedRobots.push(robot);
    } else {
      // Remove the deselected robot from the array
      const index = this.selectedRobots.indexOf(robot);
      if (index > -1) {
        this.selectedRobots.splice(index, 1);
      }
    }
  }

  startMission(): void {
    if (!this.selectedRobots.length) {
      alert('Select at least one robot before starting the mission.');
      return;
    } 
    this.missionStarted = true;
    this.socketService.send('start', {robots: this.selectedRobots});
  }

  endMission(): void {
    if(!this.missionStarted) return;
    this.missionStarted = false;
    this.socketService.send('end', {robots: this.selectedRobots});
  }

  identifyRobot(robot: Robot): void {
    alert(`Identifying Robot ${robot.id}`);
    this.socketService.send('identify', robot.id);
  }

  fetchMission(){
    this.socketService.send('fetchMission', this.filter);
  }

  // selectFilter(filter: string){
  //   this.filter = filter;
  //   this.fetchMission();
  // }
}
