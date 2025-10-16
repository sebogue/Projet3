import { Component, Input, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-robot-interface',
  templateUrl: './robot-interface.component.html',
  styleUrls: ['./robot-interface.component.css'],
})
export class RobotInterfaceComponent {
  @Input() batteryLevel!: number;
  @Input() position!: number[]; // Add the position property
  @Input() state!: string; // Add the state property
  @Input() selected!: boolean;

  @Output() identifyClick = new EventEmitter<void>();
  @Output() updateClick = new EventEmitter<void>(); // Event for updating robot
  @Output() returnClick = new EventEmitter<void>(); // Event for returning robot
  
  onIdentifyClick(): void {
    // Emit an event to notify the parent component that the "Identify" button was clicked
    this.identifyClick.emit();
  }

  onUpdateClick(): void {
    this.updateClick.emit();
  }

  onReturnClick(): void {
    this.returnClick.emit();
  }
}
