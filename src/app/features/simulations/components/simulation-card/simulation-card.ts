import { Component, effect, inject, signal } from '@angular/core';
import { SimulationsService } from '../../services/simulations.service';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'simulation-card',
  imports: [JsonPipe],
  templateUrl: './simulation-card.html',
  styleUrl: './simulation-card.css',
})
export class SimulationCard {

  private simulationsService = inject(SimulationsService);

  jobUuid = signal<string | null>(null);
  jobProgress = signal<any>(null);

  constructor(){

    effect(() => {
      const uuid = this.jobUuid();
      if( uuid ){
        console.log('Conectando socket con UUID', uuid);

        this.simulationsService.connect(uuid);


        this.simulationsService.onProgress((data) => {
          this.jobProgress.set(data);
            if (data.status === 'completed') {
              console.log("Simulación terminada, saliendo del room...");
              this.simulationsService.leaveSimulation(data.id);
              this.simulationsService.disconnect();
            }
        });

      }
    })
  }



  startSimulation(){
    this.simulationsService.runSimulation().subscribe(resp => {
      this.jobUuid.set(resp.jobUuid);
    });
  }

}
