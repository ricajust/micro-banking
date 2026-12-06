import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { RemoteManifest } from "../models/remote-manifest.model";

@Injectable({ providedIn: 'root'})
export class RemoteManifestService {

  private readonly http = inject(HttpClient);
  private readonly manifestUrl = '/remote-manifest.json';

  getManifest(): Observable<RemoteManifest> {
    return this.http.get<RemoteManifest>(this.manifestUrl);
  }
}
