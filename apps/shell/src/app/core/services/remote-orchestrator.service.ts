import { inject, Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { catchError, map, shareReplay, tap } from 'rxjs/operators';

import { RemoteManifest } from '../models/remote-manifest.model';
import { RemoteOrchestrator } from '../models/remote-orchestrator.model';

import { RemoteManifestService } from './remote-manifest.service';
import { RemoteRegistryService } from './remote-registry.service';

@Injectable({
  providedIn: 'root'
})
export class RemoteOrchestratorService implements RemoteOrchestrator {

  private readonly manifestService = inject(RemoteManifestService);
  private readonly registryService = inject(RemoteRegistryService);

  private manifest: RemoteManifest | null = null;
  private initialized = false;

  private initialization$: Observable<void> | null = null;

  initialize(): Observable<void> {

    //started: don't need repeat process
    if (this.initialized) {
      return of(undefined);
    }

    //Exist a running initialization
    if (this.initialization$) {
      return this.initialization$;
    }

    this.initialization$ = this.manifestService.getManifest()
      .pipe(
        //store manifest and registry the Remotes
        tap((manifest) => {
          this.manifest = manifest;
          this.registryService.register(manifest);

          this.initialized = true;

          console.log('Orquestração concluída!');
        }),
        //convert emission to void
        map(() => undefined),
        //threat fails and allow a new try
        catchError((error) => {
          this.initialization$ = null;
          console.error('Erro na orquestração: ', error);

          return throwError(() => error);
        }),
        //Share the same execution between subscribes
        shareReplay({
          bufferSize: 1,
          refCount: false
        })
      );

      return this.initialization$;
  }

  getManifest(): RemoteManifest | null {
    return this.manifest;
  }
}
