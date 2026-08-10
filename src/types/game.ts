export type CareerCategory = 'Cloud' | 'AI & Data' | 'Security' | 'Software Dev' | 'Infrastructure' | 'Architecture';

export interface EducationalStep {
  stepNumber: number;
  title: string;
  description: string;
  duration: string;
  recommendedModules: string[];
}

export interface MSCertification {
  code: string;
  name: string;
  level: 'Fundamentals' | 'Associate' | 'Intermediate' | 'Expert' | 'Specialty';
  url: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CareerPath {
  id: string;
  title: string;
  category: CareerCategory;
  gemType: 'ruby' | 'sapphire' | 'emerald' | 'topaz' | 'amethyst' | 'diamond';
  gemColor: string; // hex color for light glowing effects
  summary: string;
  salaryRange: string;
  industryDemand: 'Very High' | 'High' | 'Extremely High';
  keySkills: string[];
  msLearnUrl: string;
  educationalPathway: EducationalStep[];
  certifications: MSCertification[];
  handsOnProjects: string[];
  quiz: QuizQuestion;
}

export interface GemLocation {
  id: string;
  careerId: string;
  x: number;
  y: number;
  collected?: boolean;
}

export interface WallObject {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'tree' | 'rock' | 'ruin' | 'water' | 'wall' | 'fence';
}

export interface BushObject {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  isCut?: boolean;
}

export interface ChestObject {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  gemId?: string;
  rupees?: number;
  isOpened?: boolean;
}

export interface EnemyObject {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'slime' | 'goblin' | 'skeleton' | 'boss';
  hp: number;
  maxHp: number;
  facing: 'up' | 'down' | 'left' | 'right';
  vx: number;
  vy: number;
  attackCooldown: number;
  isDead?: boolean;
  hitTimer?: number;
}

export interface ShrineObject {
  id: string;
  x: number;
  y: number;
  title: string;
  careerId: string;
}

export interface LevelDefinition {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  targetConcepts: string[];
  worldWidth: number;
  worldHeight: number;
  playerStart: { x: number; y: number };
  walls: WallObject[];
  bushes: BushObject[];
  chests: ChestObject[];
  enemies: EnemyObject[];
  gems: GemLocation[];
  shrines: ShrineObject[];
  exitPortal: { x: number; y: number };
  theme: {
    bgGradientTop: string;
    bgGradientBottom: string;
    ambientColor: string;
    fogDensity: number;
  };
}

export interface PlayerState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  facing: 'up' | 'down' | 'left' | 'right';
  animState: 'idle' | 'walk' | 'attack' | 'dash' | 'hurt';
  animFrame: number;
  isAttacking: boolean;
  attackTimer: number;
  attackCooldown: number;
  isDashing: boolean;
  dashTimer: number;
  dashCooldown: number;
  invincibleTimer: number;
  health: number;
  maxHealth: number;
  hearts: number;
  maxHearts: number;
  rupees: number;
  xp: number;
  speedLevel: number;
  attackRangeLevel: number;
  dashLevel: number;
  collectedGemIds: string[];
  openedChestIds: string[];
  destroyedBushIds: string[];
  defeatedEnemyIds: string[];
}

export interface InputState {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
  attack: boolean;
  dash: boolean;
  interact: boolean;
}

