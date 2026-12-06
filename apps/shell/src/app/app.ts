import { RemoteRegistryService } from './core/services/remote-registry.service';
import { RemoteManifestService } from './core/services/remote-manifest.service';
import { Component, inject, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NxWelcome } from './nx-welcome';
import { RemoteManifest } from './core/models/remote-manifest.model';

@Component({
  imports: [NxWelcome, RouterModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit{
  private readonly remoteManifestService = inject(RemoteManifestService);
  private readonly remoteRegistryService = inject(RemoteRegistryService);
  protected title = 'shell';

  ngOnInit(): void {
    //Search for monifests urls
    this.remoteManifestService.getManifest().subscribe({
      next: (manifest) => {
          console.log('Remote Manifest carregado: ', manifest);
          this.registerRemotes(manifest);
      },
      error: (error) => { console.error('Erro ao carregar Remote Manifest: ', error) }
    });

  }
  /**
   * Register these manifests urls in Module Federation
   */
  private registerRemotes(manifest: RemoteManifest): void {
    try {
      this.remoteRegistryService.register(manifest)
      console.log('Registro dos remotes concluído');
    } catch(err) {
      console.error('Erro ao registrar Remotes', err);
      // throw err;
    }
  }
}
