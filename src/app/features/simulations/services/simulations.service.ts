import { computed, inject, Injectable, signal } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { environment } from '../../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom, Observable, tap } from 'rxjs';
import { SIMULATION_DATA } from '../../../data/simulation-config';
import { StartSimulationResponse } from '../interfaces';


@Injectable({
  providedIn: 'root',
})
export class SimulationsService {
  private socket!: Socket;
  private apiUrl = `${environment.GATEWAY_URL}/api`;

  private http = inject(HttpClient);

  constructor() {}

  /**
   * Crea la conexión al socket y se une a la simulación
   */
  connect(jobUuid: string) {
    console.log(`${environment.GATEWAY_URL}${environment.REDIS_SIMULATION_NAMESPACE}`);

    this.socket = io(`${environment.GATEWAY_URL}${environment.REDIS_SIMULATION_NAMESPACE}`, {
      transports: ['websocket'],
    });

    this.socket.on('connect', () => {
      console.log('Socket conectado');
      this.joinsimulation(jobUuid);
    });
  }

  joinsimulation(id: string) {
    this.socket.emit('joinSimulation', { id });
  }

  leaveSimulation(id: string) {
    this.socket.emit('leaveSimulation', { id });
  }

  onProgress(callback: (data: any) => void) {
    this.socket.on(environment.REDIS_SIMULATION_EVENT, callback);
  }

  disconnect() {
    this.socket?.disconnect();
  }

  runSimulation():Observable<StartSimulationResponse> {
    return this.http.post<StartSimulationResponse>(`${this.apiUrl}/simulations`, SIMULATION_DATA);
  }


}
