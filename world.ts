export type BiomePreset = 'tropical' | 'desert' | 'snow' | 'fantasy';
export type GameGenre = 'adventure' | 'survival' | 'rpg' | 'sandbox';
export type WeatherType = 'clear' | 'rain' | 'snow' | 'fog';
export type SceneObjectType =
  | 'tree'
  | 'rock'
  | 'house'
  | 'tower'
  | 'crystal'
  | 'campfire'
  | 'glb'
  | 'npc';
export type TransformMode = 'translate' | 'rotate' | 'scale';
export type EditorTab = 'prompt' | 'generate' | 'objects' | 'characters' | 'scripts';
export type PromptParserMode = 'gemini' | 'keyword';

export type ScriptEventType = 'onStart' | 'onTouch' | 'onCollect' | 'onUpdate';

export interface ObjectScript {
  id: string;
  event: ScriptEventType;
  code: string;
  enabled: boolean;
}

export interface ScriptConsoleEntry {
  id: string;
  level: 'log' | 'error' | 'info';
  source: string;
  message: string;
  timestamp: string;
}

export type CharacterTemplate = 'human' | 'robot' | 'monster' | 'animal';
export type CharacterAnimState = 'idle' | 'walk' | 'run';

export interface CharacterConfig {
  template: CharacterTemplate;
  primaryColor: string;
  accentColor: string;
  sizeScale: number;
  animState: CharacterAnimState;
  activeClipName?: string;
}

export interface WorldConfig {
  seed: number;
  biome: BiomePreset;
  genre: GameGenre;
  size: number; // 40 to 140 world units
  resolution: number; // 32 to 128 grid segments
  height: number; // 4 to 32 peak amplitude
  treeDensity: number; // 0 to 100
  rockDensity: number; // 0 to 100
  houseDensity: number; // 0 to 100
  timeOfDay: number; // 0 to 24 hours
  weather: WeatherType;
}

export interface Vec3Tuple {
  x: number;
  y: number;
  z: number;
}

export interface SceneObject {
  id: string;
  name: string;
  type: SceneObjectType;
  position: Vec3Tuple;
  rotationY: number; // radians
  scale: number; // uniform scale 0.3..4.0
  glbAssetId?: string;
  character?: CharacterConfig;
  scripts?: ObjectScript[];
}

export interface ImportedGlbAsset {
  id: string;
  name: string;
  byteLength: number;
  meshCount: number;
  vertexCount: number;
  clipNames: string[];
  buffer: ArrayBuffer;
}

export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  mode: 'gemini' | 'offline';
  createdAt: string;
  suggestedOperations?: WorldOperationsPayload;
  suggestedScript?: {
    event: 'onStart' | 'onTouch' | 'onCollect' | 'onUpdate';
    code: string;
  };
}

export interface WorldSnapshot {
  projectName: string;
  config: WorldConfig;
  objects: SceneObject[];
  playerSpawn?: Vec3Tuple;
  playerAvatar?: CharacterConfig;
  aiChat?: AiChatMessage[];
}

export type CameraPerspective = 'third' | 'first';

export interface PlayObjective {
  id: string;
  label: string;
  completed: boolean;
}

export interface PlayHudSnapshot {
  hp: number;
  maxHp: number;
  collectedCount: number;
  totalCrystals: number;
  checkpointReached: boolean;
  isSwimming: boolean;
  status: 'playing' | 'won' | 'lost';
  objectives: PlayObjective[];
  activeCheckpoint: Vec3Tuple;
}

export interface AddObjectInstruction {
  type: SceneObjectType;
  count: number;
  nearCenter?: boolean;
}

export interface WorldOperations {
  setBiome?: BiomePreset;
  setGenre?: GameGenre;
  setSize?: number;
  setResolution?: number;
  setHeight?: number;
  heightDelta?: number;
  setTreeDensity?: number;
  treeDensityDelta?: number;
  setRockDensity?: number;
  setHouseDensity?: number;
  setTimeOfDay?: number;
  setWeather?: WeatherType;
  setSeed?: number;
  randomizeSeed?: boolean;
  addObjects?: AddObjectInstruction[];
}

export interface WorldOperationsPayload {
  summary: string;
  operations: WorldOperations;
}

export interface SavedProject {
  id: string;
  name: string;
  updatedAt: string;
  snapshot: WorldSnapshot;
}
