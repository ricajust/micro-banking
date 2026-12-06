import { RemoteManifestService } from './core/services/remote-manifest.service';
import { Component, inject, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NxWelcome } from './nx-welcome';

@Component({
  imports: [NxWelcome, RouterModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit{
  private readonly RemoteManifestService = inject(RemoteManifestService);
  protected title = 'shell';

  ngOnInit(): void {
    this.RemoteManifestService.getManifest().subscribe({
      next: (manifest) => { console.log("Remote Manifest carregado: ", manifest) },
      error: (error) => { console.error("Erro ao carregar Remote Manifest: ", error) }
    })
  }
}
