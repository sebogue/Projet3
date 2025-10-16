import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { RobotDashboardComponent } from './components/robot-dashboard/robot-dashboard.component';
import { FormsModule } from '@angular/forms'; 
import { RobotService } from './services/robot.service'; 
import { RobotInterfaceComponent } from './components/robot-interface/robot-interface.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@NgModule({
  declarations: [
    AppComponent,
    RobotInterfaceComponent,
    RobotDashboardComponent,
  ],
  imports: [
    BrowserModule,
    FormsModule, 
    AppRoutingModule, 
    BrowserAnimationsModule, 
  ],
  providers: [RobotService], 
  bootstrap: [AppComponent],
})
export class AppModule {}