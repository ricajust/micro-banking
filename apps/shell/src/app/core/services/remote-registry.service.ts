import { Injectable } from "@angular/core";
import { RemoteManifest } from "../models/remote-manifest.model";
import { registerRemotes } from "@module-federation/enhanced/runtime";

@Injectable({ providedIn: 'root' })
export class RemoteRegistryService {

  register(manifest: RemoteManifest): void {
    const remotes = Object.values(manifest); //break the object Manifest in a Array ex: [{ name: 'home', entry: '...' },{...}]
    registerRemotes(remotes); //Mod.Federation method to register remotes
    console.log('Remotes registrados: ', remotes);
  }
}
