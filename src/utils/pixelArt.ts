import * as THREE from 'three';

// Top-Down Hero Cat Texture for Zelda RPG
export function generateTopDownHeroCatTexture(
  facing: 'up' | 'down' | 'left' | 'right',
  isAttacking: boolean = false,
  frame: number = 0
): THREE.CanvasTexture {
  return createPixelCanvas(48, 48, (ctx) => {
    ctx.clearRect(0, 0, 48, 48);

    const furColor = '#f97316'; // Orange Tabby
    const tunicColor = '#16a34a'; // Hero Green Tunic
    const tunicDark = '#15803d';
    const bellyColor = '#ffedd5';
    const eyeColor = '#10b981';
    const steelColor = '#e2e8f0';
    const hiltColor = '#f59e0b';

    const rect = (x: number, y: number, w: number, h: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    };

    const walkOffset = (frame % 2 === 1) ? 2 : 0;

    if (facing === 'down') {
      // Body (Tunic)
      rect(16, 20, 16, 16, tunicColor);
      rect(18, 30, 12, 4, tunicDark);

      // Head
      rect(14, 8, 20, 14, furColor);
      // Ears
      rect(14, 4, 4, 5, furColor);
      rect(15, 5, 2, 3, '#f43f5e');
      rect(30, 4, 4, 5, furColor);
      rect(31, 5, 2, 3, '#f43f5e');

      // Hero Headband
      rect(14, 10, 20, 3, tunicColor);

      // Eyes & Snout
      rect(17, 14, 4, 4, eyeColor);
      rect(27, 14, 4, 4, eyeColor);
      rect(22, 17, 4, 3, bellyColor);
      rect(23, 17, 2, 2, '#fb7185'); // Nose

      // Paws / Boots
      rect(16 + walkOffset, 36, 5, 5, bellyColor);
      rect(27 - walkOffset, 36, 5, 5, bellyColor);

      // Sword in hand
      if (isAttacking) {
        rect(32, 24, 12, 4, hiltColor); // Hilt
        rect(32, 28, 6, 16, steelColor); // Blade pointing down
        rect(33, 28, 2, 16, '#ffffff'); // Blade shine
      } else {
        rect(32, 18, 4, 12, steelColor); // Sword sheathed
        rect(31, 16, 6, 3, hiltColor);
      }
    } else if (facing === 'up') {
      // Back of Tunic
      rect(16, 18, 16, 18, tunicColor);
      rect(22, 18, 4, 18, tunicDark); // Stripe

      // Back of Head
      rect(14, 6, 20, 14, furColor);
      rect(14, 3, 4, 5, furColor);
      rect(30, 3, 4, 5, furColor);

      // Back Headband
      rect(14, 10, 20, 3, tunicColor);

      // Tail
      rect(22, 32, 4, 10, furColor);

      // Sword
      if (isAttacking) {
        rect(30, 2, 6, 16, steelColor);
        rect(29, 18, 8, 3, hiltColor);
      } else {
        rect(10, 14, 4, 14, steelColor);
        rect(9, 28, 6, 3, hiltColor);
      }
    } else if (facing === 'left') {
      // Side Tunic
      rect(18, 18, 14, 16, tunicColor);

      // Head
      rect(12, 8, 18, 14, furColor);
      rect(13, 4, 4, 5, furColor);
      rect(14, 5, 2, 3, '#f43f5e');

      // Headband
      rect(12, 10, 18, 3, tunicColor);

      // Eye
      rect(14, 14, 4, 4, eyeColor);
      rect(10, 16, 4, 3, bellyColor);

      // Feet
      rect(16 - walkOffset, 34, 6, 5, bellyColor);
      rect(24 + walkOffset, 34, 6, 5, bellyColor);

      // Sword
      if (isAttacking) {
        rect(2, 22, 16, 6, steelColor);
        rect(18, 21, 3, 8, hiltColor);
      } else {
        rect(28, 16, 4, 12, steelColor);
      }
    } else { // right
      // Side Tunic
      rect(16, 18, 14, 16, tunicColor);

      // Head
      rect(18, 8, 18, 14, furColor);
      rect(31, 4, 4, 5, furColor);
      rect(32, 5, 2, 3, '#f43f5e');

      // Headband
      rect(18, 10, 18, 3, tunicColor);

      // Eye
      rect(30, 14, 4, 4, eyeColor);
      rect(34, 16, 4, 3, bellyColor);

      // Feet
      rect(18 - walkOffset, 34, 6, 5, bellyColor);
      rect(26 + walkOffset, 34, 6, 5, bellyColor);

      // Sword
      if (isAttacking) {
        rect(30, 22, 16, 6, steelColor);
        rect(27, 21, 3, 8, hiltColor);
      } else {
        rect(14, 16, 4, 12, steelColor);
      }
    }
  });
}

// Cuttable Bush Texture (32x32)
export function generateBushTexture(): THREE.CanvasTexture {
  return createPixelCanvas(32, 32, (ctx) => {
    ctx.clearRect(0, 0, 32, 32);

    const rect = (x: number, y: number, w: number, h: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    };

    // Bush Body
    rect(4, 4, 24, 24, '#15803d');
    rect(2, 8, 28, 16, '#16a34a');
    rect(6, 2, 20, 28, '#22c55e');
    rect(8, 6, 16, 16, '#4ade80');

    // Details & Berries
    rect(10, 10, 3, 3, '#f43f5e');
    rect(20, 18, 3, 3, '#f43f5e');
    rect(18, 8, 3, 3, '#fef08a');
  });
}

// Treasure Chest Texture (32x32)
export function generateChestTexture(isOpened: boolean = false): THREE.CanvasTexture {
  return createPixelCanvas(32, 32, (ctx) => {
    ctx.clearRect(0, 0, 32, 32);

    const rect = (x: number, y: number, w: number, h: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    };

    const woodDark = '#78350f';
    const woodLight = '#a16207';
    const gold = '#f59e0b';
    const goldBright = '#fef08a';

    if (!isOpened) {
      // Base Box
      rect(4, 8, 24, 20, woodDark);
      rect(6, 10, 20, 16, woodLight);

      // Gold Trim & Lock
      rect(4, 8, 24, 3, gold);
      rect(4, 25, 24, 3, gold);
      rect(4, 8, 3, 20, gold);
      rect(25, 8, 3, 20, gold);

      // Center Keyhole Lock
      rect(13, 15, 6, 6, goldBright);
      rect(15, 17, 2, 3, '#000000');
    } else {
      // Open Chest Base
      rect(4, 16, 24, 12, woodDark);
      rect(6, 18, 20, 8, woodLight);
      rect(4, 16, 24, 2, gold);

      // Open Lid flipped up
      rect(4, 2, 24, 10, woodDark);
      rect(6, 4, 20, 6, woodLight);
      rect(4, 2, 24, 2, gold);

      // Glowing Interior Gold
      rect(8, 14, 16, 4, goldBright);
    }
  });
}

// Zelda Enemy Sprites (32x32)
export function generateEnemyTexture(type: 'slime' | 'goblin' | 'skeleton' | 'boss'): THREE.CanvasTexture {
  return createPixelCanvas(32, 32, (ctx) => {
    ctx.clearRect(0, 0, 32, 32);

    const rect = (x: number, y: number, w: number, h: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    };

    if (type === 'boss') {
      // Big Boss Monster (scales to 64x64 via drawImage)
      // Base Body
      rect(4, 4, 24, 24, '#7f1d1d');
      rect(6, 6, 20, 20, '#991b1b');
      rect(8, 8, 16, 16, '#b91c1c');
      
      // Eyes
      rect(10, 12, 4, 4, '#fef08a');
      rect(11, 13, 2, 2, '#000000');
      rect(18, 12, 4, 4, '#fef08a');
      rect(19, 13, 2, 2, '#000000');

      // Mouth/Teeth
      rect(10, 20, 12, 4, '#000000');
      rect(11, 20, 2, 2, '#ffffff');
      rect(15, 20, 2, 2, '#ffffff');
      rect(19, 20, 2, 2, '#ffffff');
      
      // Horns
      rect(6, 0, 4, 6, '#450a0a');
      rect(22, 0, 4, 6, '#450a0a');

    } else if (type === 'slime') {
      // Slime Body
      rect(6, 14, 20, 14, '#10b981');
      rect(4, 18, 24, 10, '#34d399');
      rect(8, 10, 16, 18, '#a7f3d0');

      // Slime Eyes
      rect(10, 14, 4, 5, '#000000');
      rect(11, 15, 2, 2, '#ffffff');
      rect(18, 14, 4, 5, '#000000');
      rect(19, 15, 2, 2, '#ffffff');
    } else if (type === 'goblin') {
      // Goblin Head & Ears
      rect(8, 6, 16, 14, '#15803d');
      rect(2, 8, 6, 5, '#16a34a'); // Ear Left
      rect(24, 8, 6, 5, '#16a34a'); // Ear Right

      // Eyes
      rect(10, 10, 4, 3, '#ef4444');
      rect(18, 10, 4, 3, '#ef4444');

      // Goblin Armor Body
      rect(10, 20, 12, 10, '#b45309');
      rect(12, 22, 8, 6, '#78350f');
    } else { // skeleton
      // Skull
      rect(8, 4, 16, 14, '#e2e8f0');
      rect(10, 10, 4, 4, '#0f172a'); // Eye Socket
      rect(18, 10, 4, 4, '#0f172a');
      rect(14, 14, 4, 2, '#0f172a'); // Nose

      // Teeth
      rect(10, 16, 12, 2, '#0f172a');

      // Ribcage
      rect(10, 20, 12, 10, '#cbd5e1');
      rect(12, 22, 8, 2, '#0f172a');
      rect(12, 26, 8, 2, '#0f172a');
    }
  });
}

// Ancient Knowledge Shrine Texture (48x48)
export function generateShrineTexture(): THREE.CanvasTexture {
  return createPixelCanvas(48, 48, (ctx) => {
    ctx.clearRect(0, 0, 48, 48);

    const rect = (x: number, y: number, w: number, h: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    };

    // Stone Pedestal
    rect(4, 32, 40, 12, '#334155');
    rect(8, 28, 32, 6, '#475569');
    rect(12, 20, 24, 10, '#64748b');

    // Glowing Microsoft Crystal Floating On Top
    rect(20, 6, 8, 12, '#06b6d4');
    rect(18, 8, 12, 8, '#38bdf8');
    rect(22, 4, 4, 16, '#67e8f9');
  });
}

// Rupee Icon Texture (16x16)
export function generateRupeeTexture(): THREE.CanvasTexture {
  return createPixelCanvas(16, 16, (ctx) => {
    ctx.clearRect(0, 0, 16, 16);

    const rect = (x: number, y: number, w: number, h: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    };

    // Green Emerald Rupee
    rect(6, 1, 4, 14, '#10b981');
    rect(4, 3, 8, 10, '#34d399');
    rect(2, 5, 12, 6, '#6ee7b7');
    rect(6, 3, 4, 10, '#a7f3d0');
  });
}

// Heart Container Icon Texture (16x16)
export function generateHeartTexture(): THREE.CanvasTexture {
  return createPixelCanvas(16, 16, (ctx) => {
    ctx.clearRect(0, 0, 16, 16);

    const rect = (x: number, y: number, w: number, h: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    };

    rect(2, 3, 5, 4, '#ef4444');
    rect(9, 3, 5, 4, '#ef4444');
    rect(1, 5, 14, 5, '#dc2626');
    rect(3, 10, 10, 3, '#b91c1c');
    rect(5, 13, 6, 2, '#991b1b');
    rect(7, 15, 2, 1, '#7f1d1d');
    rect(3, 4, 2, 2, '#fca5a5'); // Shine
  });
}

// Helper to create a canvas-based pixel art texture
export function createPixelCanvas(width: number, height: number, drawFn: (ctx: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.imageSmoothingEnabled = false;
    drawFn(ctx);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  return texture;
}

// Draw Cat Sprite (32x32 pixel art grid)
export function generateCatTexture(frame: string): THREE.CanvasTexture {
  return createPixelCanvas(32, 32, (ctx) => {
    ctx.clearRect(0, 0, 32, 32);

    // Color palette for nimble forest cat
    const furColor = '#f97316'; // Orange tabby
    const furDark = '#ea580c';
    const bellyColor = '#ffedd5'; // Cream white
    const eyeColor = '#10b981'; // Emerald cat eyes
    const innerEar = '#f43f5e';
    const noseColor = '#fb7185';

    // Grid pixel size (1 unit = 1 pixel)
    const px = (x: number, y: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, 1, 1);
    };

    const rect = (x: number, y: number, w: number, h: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    };

    // Draw based on animation state
    if (frame === 'idle' || frame === 'idle_2') {
      // Body
      rect(10, 16, 12, 11, furColor);
      rect(12, 18, 8, 8, bellyColor); // Belly

      // Ears
      rect(10, 5, 3, 4, furColor);
      rect(11, 6, 1, 2, innerEar);
      rect(19, 5, 3, 4, furColor);
      rect(20, 6, 1, 2, innerEar);

      // Head
      rect(9, 9, 14, 9, furColor);
      // Stripes
      rect(15, 9, 2, 3, furDark);
      rect(12, 9, 1, 2, furDark);
      rect(19, 9, 1, 2, furDark);

      // Eyes
      rect(11, 12, 3, 3, '#ffffff');
      rect(12, 12, 2, 2, eyeColor);
      rect(18, 12, 3, 3, '#ffffff');
      rect(18, 12, 2, 2, eyeColor);

      // Nose & Whiskers
      rect(15, 14, 2, 1, noseColor);
      rect(6, 14, 3, 1, '#ffffff');
      rect(23, 14, 3, 1, '#ffffff');

      // Paws
      rect(10, 26, 3, 3, bellyColor);
      rect(19, 26, 3, 3, bellyColor);

      // Tail swish
      const tailY = frame === 'idle' ? 20 : 19;
      rect(6, tailY, 4, 3, furColor);
      rect(4, tailY - 3, 3, 4, furColor);
      rect(5, tailY - 5, 2, 2, furDark);
    } else if (frame.startsWith('run')) {
      const step = parseInt(frame.split('_')[1] || '0', 10);
      
      // Dynamic Running Body
      rect(8, 14, 16, 9, furColor);
      rect(11, 17, 10, 5, bellyColor);

      // Head stretched forward
      rect(18, 8, 12, 8, furColor);
      rect(20, 5, 3, 3, furColor); // Ear
      rect(21, 6, 1, 2, innerEar);

      // Eye & Whiskers
      rect(25, 10, 2, 2, eyeColor);
      rect(28, 11, 3, 1, '#ffffff');

      // Animated Legs
      if (step % 2 === 0) {
        rect(7, 21, 3, 6, furDark); // Rear left
        rect(12, 21, 3, 5, bellyColor); // Rear right
        rect(19, 21, 3, 5, furDark); // Front left
        rect(24, 21, 3, 6, bellyColor); // Front right
      } else {
        rect(5, 20, 5, 3, furDark);
        rect(10, 21, 3, 6, bellyColor);
        rect(17, 21, 3, 6, furDark);
        rect(22, 20, 5, 3, bellyColor);
      }

      // Tail straight out back
      rect(2, 13, 6, 2, furColor);
      rect(0, 11, 3, 3, furDark);
    } else if (frame === 'jump') {
      // Jumping cat - legs extended upward/forward
      rect(10, 10, 12, 12, furColor);
      rect(12, 12, 8, 8, bellyColor);

      // Head looking up
      rect(10, 3, 12, 8, furColor);
      rect(10, 1, 3, 3, furColor); // Left Ear
      rect(19, 1, 3, 3, furColor); // Right Ear
      rect(12, 6, 3, 2, eyeColor);
      rect(17, 6, 3, 2, eyeColor);

      // Reaching Front Paws
      rect(21, 6, 5, 3, bellyColor);
      rect(6, 6, 5, 3, bellyColor);

      // Back Paws tucked
      rect(9, 21, 4, 4, furDark);
      rect(19, 21, 4, 4, furDark);

      // Tail pointing down
      rect(14, 22, 3, 6, furColor);
    } else if (frame === 'dash') {
      // Pounce / Dash Effect - horizontal streak
      rect(4, 12, 24, 8, furColor);
      rect(8, 14, 16, 4, bellyColor);

      // Forward head
      rect(22, 9, 8, 7, furColor);
      rect(26, 11, 2, 2, eyeColor);

      // Speed lines
      rect(0, 10, 4, 1, '#fed7aa');
      rect(2, 15, 5, 1, '#fed7aa');
      rect(1, 18, 4, 1, '#fed7aa');
    } else {
      // Fall or generic
      rect(10, 12, 12, 10, furColor);
      rect(12, 14, 8, 6, bellyColor);
      rect(10, 6, 12, 7, furColor);
      rect(12, 8, 2, 2, eyeColor);
      rect(18, 8, 2, 2, eyeColor);
    }
  });
}

// Gem textures with bright glowing pixel centers
export function generateGemTexture(colorHex: string): THREE.CanvasTexture {
  return createPixelCanvas(24, 24, (ctx) => {
    ctx.clearRect(0, 0, 24, 24);

    // Glowing outer aura
    ctx.fillStyle = colorHex;
    ctx.globalAlpha = 0.3;
    ctx.beginPath();
    ctx.arc(12, 12, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = 1.0;

    // Pixel Diamond shape
    const gemCoords = [
      { x: 12, y: 3 },
      { x: 10, y: 5 }, { x: 11, y: 5 }, { x: 12, y: 5 }, { x: 13, y: 5 }, { x: 14, y: 5 },
      { x: 8, y: 7 }, { x: 9, y: 7 }, { x: 10, y: 7 }, { x: 11, y: 7 }, { x: 12, y: 7 }, { x: 13, y: 7 }, { x: 14, y: 7 }, { x: 15, y: 7 }, { x: 16, y: 7 },
      { x: 7, y: 9 }, { x: 17, y: 9 },
      { x: 8, y: 11 }, { x: 16, y: 11 },
      { x: 9, y: 13 }, { x: 15, y: 13 },
      { x: 10, y: 15 }, { x: 14, y: 15 },
      { x: 11, y: 17 }, { x: 13, y: 17 },
      { x: 12, y: 19 }
    ];

    // Fill gem body
    ctx.fillStyle = colorHex;
    gemCoords.forEach(c => ctx.fillRect(c.x, c.y, 1, 1));

    // Fill interior
    ctx.fillStyle = colorHex;
    ctx.fillRect(8, 8, 9, 7);
    ctx.fillRect(9, 15, 7, 3);

    // Highlight shine on top-left facet
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(10, 6, 2, 2);
    ctx.fillRect(8, 8, 2, 2);
    ctx.fillRect(11, 8, 1, 1);
  });
}

// Platform Textures
export function generatePlatformTexture(type: string): THREE.CanvasTexture {
  return createPixelCanvas(64, 32, (ctx) => {
    ctx.clearRect(0, 0, 64, 32);

    if (type === 'mossy') {
      // Dark ancient stone base
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 6, 64, 26);

      // Stone brick details
      ctx.fillStyle = '#334155';
      for (let i = 0; i < 64; i += 16) {
        ctx.fillRect(i, 8, 1, 24);
        ctx.fillRect(i + 8, 16, 8, 1);
      }

      // Bright pixel moss on top
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(0, 0, 64, 6);
      ctx.fillStyle = '#15803d';
      ctx.fillRect(0, 5, 64, 2);

      // Dripping moss tassels
      const drips = [4, 12, 19, 28, 37, 45, 52, 60];
      drips.forEach(d => {
        ctx.fillStyle = '#22c55e';
        ctx.fillRect(d, 6, 2, 3);
        ctx.fillRect(d + 1, 9, 1, 2);
      });
    } else if (type === 'floating' || type === 'stone') {
      // Floating rune stone platform
      ctx.fillStyle = '#3f3f46';
      ctx.fillRect(0, 4, 64, 28);

      // Top highlighted trim
      ctx.fillStyle = '#71717a';
      ctx.fillRect(0, 0, 64, 4);

      // Glowing rune lines in middle
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(12, 14, 8, 2);
      ctx.fillRect(18, 10, 2, 10);
      ctx.fillRect(38, 14, 10, 2);
      ctx.fillRect(42, 12, 2, 6);
    } else if (type === 'bouncy_mushroom') {
      // Bouncy Glowing Forest Mushroom
      ctx.fillStyle = '#f43f5e'; // Red cap
      ctx.fillRect(8, 0, 48, 16);
      ctx.fillRect(4, 4, 56, 12);

      // White spots on cap
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(12, 4, 8, 4);
      ctx.fillRect(28, 2, 10, 5);
      ctx.fillRect(44, 5, 8, 4);

      // Mushroom Stem
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(22, 16, 20, 16);
      ctx.fillStyle = '#fde68a';
      ctx.fillRect(24, 16, 4, 16);
    } else if (type === 'crumbling') {
      // Cracked, crumbling golden ruins
      ctx.fillStyle = '#78350f';
      ctx.fillRect(0, 2, 64, 30);
      ctx.fillStyle = '#b45309';
      ctx.fillRect(0, 0, 64, 4);

      // Cracks
      ctx.fillStyle = '#000000';
      ctx.fillRect(10, 4, 2, 10);
      ctx.fillRect(12, 12, 6, 2);
      ctx.fillRect(34, 6, 2, 16);
      ctx.fillRect(50, 10, 8, 2);
    } else {
      // Moving wooden platform
      ctx.fillStyle = '#854d0e';
      ctx.fillRect(0, 2, 64, 28);
      ctx.fillStyle = '#a16207';
      ctx.fillRect(0, 0, 64, 4);
      ctx.fillStyle = '#ca8a04';
      ctx.fillRect(4, 8, 56, 2);
      ctx.fillRect(4, 18, 56, 2);
    }
  });
}

// Exit Portal Altar Texture
export function generatePortalTexture(): THREE.CanvasTexture {
  return createPixelCanvas(64, 64, (ctx) => {
    ctx.clearRect(0, 0, 64, 64);

    // Stone Pedestal Base
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(8, 48, 48, 16);
    ctx.fillStyle = '#334155';
    ctx.fillRect(12, 44, 40, 4);

    // Swirling Portal Ring
    const gradient = ctx.createRadialGradient(32, 24, 4, 32, 24, 22);
    gradient.addColorStop(0, '#ffffff');
    gradient.addColorStop(0.4, '#a855f7');
    gradient.addColorStop(0.8, '#3b82f6');
    gradient.addColorStop(1, 'transparent');

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(32, 24, 22, 0, Math.PI * 2);
    ctx.fill();

    // Portal Sparkles
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(30, 22, 4, 4);
    ctx.fillRect(22, 16, 2, 2);
    ctx.fillRect(40, 28, 3, 3);
    ctx.fillRect(26, 32, 2, 2);
  });
}

// Particle Star Texture for Magic Sparkles
export function generateStarParticleTexture(): THREE.CanvasTexture {
  return createPixelCanvas(16, 16, (ctx) => {
    ctx.clearRect(0, 0, 16, 16);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(7, 2, 2, 12);
    ctx.fillRect(2, 7, 12, 2);
    ctx.fillRect(5, 5, 6, 6);
  });
}

// Caribbean Palm Tree Texture (64x128 pixel art canvas)
export function generatePalmTreeTexture(): THREE.CanvasTexture {
  return createPixelCanvas(64, 128, (ctx) => {
    ctx.clearRect(0, 0, 64, 128);

    const rect = (x: number, y: number, w: number, h: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    };

    // Slender Curved Trunk
    const trunkColor = '#78350f';
    const trunkHighlight = '#a16207';

    // Draw trunk curve from base (32, 128) up to top (32, 45)
    for (let y = 45; y < 128; y++) {
      const curveX = Math.sin((y - 45) * 0.04) * 12 + 28;
      rect(Math.round(curveX), y, 6, 1, trunkColor);
      rect(Math.round(curveX) + 1, y, 2, 1, trunkHighlight);
      // Trunk segments / rings
      if (y % 6 === 0) {
        rect(Math.round(curveX) - 1, y, 8, 1, '#451a03');
      }
    }

    // Coconuts cluster at top of trunk
    rect(28, 42, 4, 4, '#713f12');
    rect(33, 43, 4, 4, '#854d0e');
    rect(30, 46, 5, 4, '#713f12');

    // Spreading Caribbean Palm Fronds (Leaves)
    const leafGreen = '#16a34a';
    const leafBright = '#4ade80';
    const leafDark = '#15803d';

    // Left arch frond 1
    rect(12, 25, 18, 4, leafGreen);
    rect(8, 28, 12, 4, leafGreen);
    rect(2, 32, 10, 4, leafDark);
    rect(10, 26, 16, 2, leafBright);

    // Left arch frond 2 (higher)
    rect(14, 15, 16, 4, leafGreen);
    rect(6, 18, 12, 4, leafGreen);
    rect(0, 22, 10, 4, leafDark);

    // Top fronds
    rect(22, 5, 6, 20, leafGreen);
    rect(28, 2, 6, 22, leafBright);
    rect(34, 5, 6, 20, leafGreen);

    // Right arch frond 1
    rect(34, 25, 18, 4, leafGreen);
    rect(42, 28, 12, 4, leafGreen);
    rect(50, 32, 10, 4, leafDark);
    rect(36, 26, 16, 2, leafBright);

    // Right arch frond 2 (higher)
    rect(32, 15, 16, 4, leafGreen);
    rect(44, 18, 12, 4, leafGreen);
    rect(52, 22, 10, 4, leafDark);
  });
}

// Glowing Caribbean Tropical Sun Texture
export function generateSunTexture(): THREE.CanvasTexture {
  return createPixelCanvas(64, 64, (ctx) => {
    ctx.clearRect(0, 0, 64, 64);

    const grad = ctx.createRadialGradient(32, 32, 4, 32, 32, 30);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.3, '#fef08a');
    grad.addColorStop(0.6, '#fde047');
    grad.addColorStop(0.85, '#f97316');
    grad.addColorStop(1, 'transparent');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(32, 32, 30, 0, Math.PI * 2);
    ctx.fill();
  });
}

