import { LevelDefinition } from '../types/game';

export const LEVELS: LevelDefinition[] = [
  {
    id: 1,
    title: 'Realm 1: Caribbean Overworld Island',
    subtitle: 'Foundational Cloud & Developer Pathways',
    description: 'Explore the golden sandy shores and palm glades of the overworld! Slash bushes, open treasure chests, defeat slimes, and consult ancient Microsoft Knowledge Shrines.',
    targetConcepts: ['Sword Attack & D-Pad Movement', 'Azure Fundamentals (AZ-900)', 'Full-Stack Software Dev'],
    worldWidth: 1200,
    worldHeight: 1000,
    playerStart: { x: 120, y: 180 },
    walls: [
      { id: 'w_top', x: 0, y: 0, width: 1200, height: 40, type: 'tree' },
      { id: 'w_bot', x: 0, y: 960, width: 1200, height: 40, type: 'water' },
      { id: 'w_left', x: 0, y: 0, width: 40, height: 1000, type: 'tree' },
      { id: 'w_right', x: 1160, y: 0, width: 40, height: 1000, type: 'water' },
      { id: 'w_river1', x: 450, y: 0, width: 60, height: 600, type: 'water' },
      { id: 'w_river2', x: 450, y: 720, width: 60, height: 280, type: 'water' },
      { id: 't1', x: 200, y: 300, width: 80, height: 80, type: 'tree' },
      { id: 't2', x: 700, y: 200, width: 100, height: 80, type: 'tree' },
      { id: 't3', x: 850, y: 550, width: 80, height: 80, type: 'tree' }
    ],
    bushes: [
      { id: 'b1', x: 220, y: 150, width: 32, height: 32 },
      { id: 'b2', x: 260, y: 150, width: 32, height: 32 },
      { id: 'b3', x: 300, y: 150, width: 32, height: 32 },
      { id: 'b4', x: 600, y: 320, width: 32, height: 32 },
      { id: 'b5', x: 640, y: 320, width: 32, height: 32 },
      { id: 'b6', x: 900, y: 250, width: 32, height: 32 }
    ],
    chests: [
      { id: 'c1', x: 320, y: 350, width: 32, height: 32, gemId: 'azure-admin', rupees: 25 },
      { id: 'c2', x: 980, y: 200, width: 32, height: 32, gemId: 'software-developer', rupees: 35 }
    ],
    enemies: [
      { id: 'e1', x: 300, y: 500, width: 32, height: 32, type: 'slime', hp: 2, maxHp: 2, facing: 'down', vx: 0, vy: 0, attackCooldown: 0 },
      { id: 'e2', x: 750, y: 400, width: 32, height: 32, type: 'slime', hp: 2, maxHp: 2, facing: 'down', vx: 0, vy: 0, attackCooldown: 0 },
      { id: 'e3', x: 880, y: 700, width: 32, height: 32, type: 'goblin', hp: 3, maxHp: 3, facing: 'left', vx: 0, vy: 0, attackCooldown: 0 }
    ],
    gems: [
      { id: 'l1_gem1', careerId: 'azure-admin', x: 320, y: 320 },
      { id: 'l1_gem2', careerId: 'software-developer', x: 980, y: 170 }
    ],
    shrines: [
      { id: 's1', x: 180, y: 650, title: 'Azure Cloud Shrine', careerId: 'azure-admin' },
      { id: 's2', x: 1000, y: 450, title: 'Developer Knowledge Shrine', careerId: 'software-developer' }
    ],
    exitPortal: { x: 1080, y: 850 },
    theme: {
      bgGradientTop: '#0ea5e9',
      bgGradientBottom: '#06b6d4',
      ambientColor: '#fef08a',
      fogDensity: 0.02
    }
  },

  {
    id: 2,
    title: 'Realm 2: Bioluminescent Lagoon Dungeon',
    subtitle: 'Data Engineering & Security Pathways',
    description: 'Enter an ancient underwater temple flanked by glowing blue waters! Battle goblin guards and open gilded chests to claim Microsoft Data and Security career gems.',
    targetConcepts: ['Sword Combos & Enemy Knockback', 'Cybersecurity Ops (SC-200)', 'Data Engineering (DP-600)'],
    worldWidth: 1400,
    worldHeight: 1100,
    playerStart: { x: 100, y: 150 },
    walls: [
      { id: 'l2_w1', x: 0, y: 0, width: 1400, height: 40, type: 'ruin' },
      { id: 'l2_w2', x: 0, y: 1060, width: 1400, height: 40, type: 'ruin' },
      { id: 'l2_w3', x: 0, y: 0, width: 40, height: 1100, type: 'ruin' },
      { id: 'l2_w4', x: 1360, y: 0, width: 40, height: 1100, type: 'ruin' },
      { id: 'l2_wat1', x: 350, y: 200, width: 700, height: 80, type: 'water' },
      { id: 'l2_wat2', x: 350, y: 600, width: 700, height: 80, type: 'water' }
    ],
    bushes: [
      { id: 'l2_b1', x: 200, y: 400, width: 32, height: 32 },
      { id: 'l2_b2', x: 240, y: 400, width: 32, height: 32 },
      { id: 'l2_b3', x: 800, y: 450, width: 32, height: 32 }
    ],
    chests: [
      { id: 'l2_c1', x: 680, y: 120, width: 32, height: 32, gemId: 'cybersecurity-analyst', rupees: 40 },
      { id: 'l2_c2', x: 1150, y: 450, width: 32, height: 32, gemId: 'data-engineer', rupees: 50 }
    ],
    enemies: [
      { id: 'l2_e1', x: 400, y: 400, width: 32, height: 32, type: 'goblin', hp: 3, maxHp: 3, facing: 'down', vx: 0, vy: 0, attackCooldown: 0 },
      { id: 'l2_e2', x: 900, y: 350, width: 32, height: 32, type: 'goblin', hp: 3, maxHp: 3, facing: 'left', vx: 0, vy: 0, attackCooldown: 0 },
      { id: 'l2_e3', x: 650, y: 800, width: 32, height: 32, type: 'skeleton', hp: 4, maxHp: 4, facing: 'up', vx: 0, vy: 0, attackCooldown: 0 }
    ],
    gems: [
      { id: 'l2_gem1', careerId: 'cybersecurity-analyst', x: 680, y: 90 },
      { id: 'l2_gem2', careerId: 'data-engineer', x: 1150, y: 420 }
    ],
    shrines: [
      { id: 'l2_s1', x: 200, y: 800, title: 'Security Operations Shrine', careerId: 'cybersecurity-analyst' },
      { id: 'l2_s2', x: 1100, y: 800, title: 'Data Analytics Shrine', careerId: 'data-engineer' }
    ],
    exitPortal: { x: 1250, y: 950 },
    theme: {
      bgGradientTop: '#030712',
      bgGradientBottom: '#0284c7',
      ambientColor: '#38bdf8',
      fogDensity: 0.05
    }
  },

  {
    id: 3,
    title: 'Realm 3: Emerald Island Rainforest Temple',
    subtitle: 'AI Engineering & Cloud Automation',
    description: 'Traverse lush rainforest mazes flanked by ancient mossy stone pillars! Defeat skeletal guardians to uncover Microsoft AI and DevOps career pathways.',
    targetConcepts: ['Sword Attacks & Pounce Dash', 'Azure AI Engineer (AI-102)', 'Azure DevOps Expert (AZ-400)'],
    worldWidth: 1500,
    worldHeight: 1200,
    playerStart: { x: 100, y: 150 },
    walls: [
      { id: 'l3_w1', x: 0, y: 0, width: 1500, height: 40, type: 'tree' },
      { id: 'l3_w2', x: 0, y: 1160, width: 1500, height: 40, type: 'tree' },
      { id: 'l3_w3', x: 0, y: 0, width: 40, height: 1200, type: 'tree' },
      { id: 'l3_w4', x: 1460, y: 0, width: 40, height: 1200, type: 'tree' },
      { id: 'l3_p1', x: 300, y: 200, width: 80, height: 400, type: 'ruin' },
      { id: 'l3_p2', x: 700, y: 400, width: 80, height: 500, type: 'ruin' },
      { id: 'l3_p3', x: 1100, y: 200, width: 80, height: 400, type: 'ruin' }
    ],
    bushes: [
      { id: 'l3_b1', x: 180, y: 300, width: 32, height: 32 },
      { id: 'l3_b2', x: 500, y: 250, width: 32, height: 32 },
      { id: 'l3_b3', x: 900, y: 300, width: 32, height: 32 }
    ],
    chests: [
      { id: 'l3_c1', x: 500, y: 120, width: 32, height: 32, gemId: 'ai-engineer', rupees: 60 },
      { id: 'l3_c2', x: 1300, y: 400, width: 32, height: 32, gemId: 'devops-engineer', rupees: 75 }
    ],
    enemies: [
      { id: 'l3_e1', x: 200, y: 700, width: 32, height: 32, type: 'skeleton', hp: 4, maxHp: 4, facing: 'down', vx: 0, vy: 0, attackCooldown: 0 },
      { id: 'l3_e2', x: 900, y: 700, width: 32, height: 32, type: 'skeleton', hp: 4, maxHp: 4, facing: 'left', vx: 0, vy: 0, attackCooldown: 0 },
      { id: 'l3_e3', x: 1250, y: 200, width: 32, height: 32, type: 'goblin', hp: 3, maxHp: 3, facing: 'down', vx: 0, vy: 0, attackCooldown: 0 }
    ],
    gems: [
      { id: 'l3_gem1', careerId: 'ai-engineer', x: 500, y: 90 },
      { id: 'l3_gem2', careerId: 'devops-engineer', x: 1300, y: 370 }
    ],
    shrines: [
      { id: 'l3_s1', x: 500, y: 900, title: 'AI Engineering Shrine', careerId: 'ai-engineer' },
      { id: 'l3_s2', x: 1250, y: 900, title: 'DevOps & Automation Shrine', careerId: 'devops-engineer' }
    ],
    exitPortal: { x: 1350, y: 1050 },
    theme: {
      bgGradientTop: '#064e3b',
      bgGradientBottom: '#0e7490',
      ambientColor: '#a7f3d0',
      fogDensity: 0.04
    }
  },

  {
    id: 4,
    title: 'Realm 4: Volcanic Soca Peak Shrine',
    subtitle: 'Solutions Architect & Power Platform Mastery',
    description: 'Summit the volcanic peak bathed in a golden sunset! Defeat the island guardians to claim the Solutions Architect Diamond Gem.',
    targetConcepts: ['Master Action Combat Execution', 'Solutions Architect (AZ-305)', 'Power Platform Dev (PL-400)'],
    worldWidth: 1600,
    worldHeight: 1300,
    playerStart: { x: 120, y: 180 },
    walls: [
      { id: 'l4_w1', x: 0, y: 0, width: 1600, height: 40, type: 'rock' },
      { id: 'l4_w2', x: 0, y: 1260, width: 1600, height: 40, type: 'rock' },
      { id: 'l4_w3', x: 0, y: 0, width: 40, height: 1300, type: 'rock' },
      { id: 'l4_w4', x: 1560, y: 0, width: 40, height: 1300, type: 'rock' }
    ],
    bushes: [
      { id: 'l4_b1', x: 300, y: 300, width: 32, height: 32 },
      { id: 'l4_b2', x: 800, y: 300, width: 32, height: 32 }
    ],
    chests: [
      { id: 'l4_c1', x: 800, y: 120, width: 32, height: 32, gemId: 'solutions-architect', rupees: 100 },
      { id: 'l4_c2', x: 1400, y: 500, width: 32, height: 32, gemId: 'power-platform-dev', rupees: 100 }
    ],
    enemies: [
      { id: 'l4_e1', x: 400, y: 500, width: 32, height: 32, type: 'skeleton', hp: 5, maxHp: 5, facing: 'down', vx: 0, vy: 0, attackCooldown: 0 },
      { id: 'l4_e2', x: 900, y: 600, width: 32, height: 32, type: 'skeleton', hp: 5, maxHp: 5, facing: 'left', vx: 0, vy: 0, attackCooldown: 0 },
      { id: 'l4_e3', x: 1200, y: 800, width: 32, height: 32, type: 'goblin', hp: 4, maxHp: 4, facing: 'up', vx: 0, vy: 0, attackCooldown: 0 }
    ],
    gems: [
      { id: 'l4_gem1', careerId: 'solutions-architect', x: 800, y: 90 },
      { id: 'l4_gem2', careerId: 'power-platform-dev', x: 1400, y: 470 }
    ],
    shrines: [
      { id: 'l4_s1', x: 800, y: 1000, title: 'Solutions Architect Shrine', careerId: 'solutions-architect' },
      { id: 'l4_s2', x: 1350, y: 1000, title: 'Power Platform Shrine', careerId: 'power-platform-dev' }
    ],
    exitPortal: { x: 1450, y: 1150 },
    theme: {
      bgGradientTop: '#3b0764',
      bgGradientBottom: '#ea580c',
      ambientColor: '#fed7aa',
      fogDensity: 0.03
    }
  },

  {
    id: 5,
    title: 'Realm 5: The Final Challenge',
    subtitle: 'Defeat the Boss to Complete Your Journey',
    description: 'Face the ultimate challenge. Survive the onslaught and defeat the Boss!',
    targetConcepts: ['Combat Mastery', 'Evasion', 'Tactical Positioning'],
    worldWidth: 1000,
    worldHeight: 1000,
    playerStart: { x: 500, y: 800 },
    walls: [
      { id: 'l5_w1', x: 0, y: 0, width: 1000, height: 40, type: 'rock' },
      { id: 'l5_w2', x: 0, y: 960, width: 1000, height: 40, type: 'rock' },
      { id: 'l5_w3', x: 0, y: 0, width: 40, height: 1000, type: 'rock' },
      { id: 'l5_w4', x: 960, y: 0, width: 40, height: 1000, type: 'rock' },
      { id: 'l5_w5', x: 200, y: 200, width: 100, height: 100, type: 'ruin' },
      { id: 'l5_w6', x: 700, y: 200, width: 100, height: 100, type: 'ruin' }
    ],
    bushes: [
      { id: 'l5_b1', x: 200, y: 800, width: 32, height: 32 },
      { id: 'l5_b2', x: 700, y: 800, width: 32, height: 32 }
    ],
    chests: [
      { id: 'l5_c1', x: 500, y: 150, width: 32, height: 32, rupees: 500 }
    ],
    enemies: [
      { id: 'l5_boss1', x: 500, y: 300, width: 64, height: 64, type: 'boss', hp: 30, maxHp: 30, facing: 'down', vx: 0, vy: 0, attackCooldown: 0 }
    ],
    gems: [
    ],
    shrines: [
    ],
    exitPortal: { x: 500, y: 100 },
    theme: {
      bgGradientTop: '#450a0a',
      bgGradientBottom: '#000000',
      ambientColor: '#fca5a5',
      fogDensity: 0.05
    }
  }
];


