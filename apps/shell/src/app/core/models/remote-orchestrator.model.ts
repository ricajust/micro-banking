import { Observable } from "rxjs";
import { RemoteManifest } from "./remote-manifest.model";

export interface RemoteOrchestrator {
  initialize(): Observable<void>;
  getManifest(): RemoteManifest | null;
}
