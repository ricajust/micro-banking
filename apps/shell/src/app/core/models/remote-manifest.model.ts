export interface RemoteConfig {
  name: string;
  entry: string;
}

export type RemoteManifest = Record<string, RemoteConfig>;
