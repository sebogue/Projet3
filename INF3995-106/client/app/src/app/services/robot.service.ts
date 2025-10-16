import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class RobotService {
  getRobots() {
    // Simulate fetching data from a DB
    return [
      { id: 0, batteryLevel: 80, position: [13,10], state: 'Active', selected:false },
      { id: 1, batteryLevel: 60, position: [0,0], state: 'Inactive', selected:false },

    ];
  }
}
