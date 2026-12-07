import { Component, inject, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NxWelcome } from './nx-welcome';
import { RemoteOrchestratorService } from './core/services/remote-orchestrator.service';

@Component({
  imports: [NxWelcome, RouterModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit{
  private readonly orchestrator = inject(RemoteOrchestratorService);
  protected title = 'shell';

  ngOnInit(): void {
    //Search for monifests urls
    this.orchestrator.initialize().subscribe({
      next: () => {
        console.log('Shell inicializado com sucesso!!!');
        console.log('Manifesto: ', this.orchestrator.getManifest());
      },
      error: (error) => {
        console.error('Falha na inicialização do Shell: ', error);
      }
    });
  }
}
