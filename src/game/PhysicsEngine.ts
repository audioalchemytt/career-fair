import { PlayerState, InputState, WallObject, BushObject, ChestObject, EnemyObject, GemLocation, ShrineObject } from '../types/game';
import { audioEngine } from '../utils/audio';

const MOVE_SPEED = 4.2;
const DASH_SPEED = 9.5;
const DASH_DURATION = 10;
const DASH_COOLDOWN = 35;
const ATTACK_DURATION = 12;
const ATTACK_COOLDOWN = 18;

export interface PhysicsResult {
  player: PlayerState;
  enemies: EnemyObject[];
  chests: ChestObject[];
  bushes: BushObject[];
  collectedGems: string[];
  openedChests: string[];
  destroyedBushes: string[];
  interactedShrine?: ShrineObject;
  reachedExit: boolean;
}

export function updatePhysics(
  player: PlayerState,
  input: InputState,
  walls: WallObject[],
  bushes: BushObject[],
  chests: ChestObject[],
  enemies: EnemyObject[],
  gems: GemLocation[],
  shrines: ShrineObject[],
  exitPortal: { x: number; y: number },
  deltaTime: number
): PhysicsResult {
  const p = { ...player };
  const currentEnemies = enemies.map((e) => ({ ...e }));
  const currentChests = chests.map((c) => ({ ...c }));
  const currentBushes = bushes.map((b) => ({ ...b }));

  const newlyCollectedGems: string[] = [];
  const newlyOpenedChests: string[] = [];
  const newlyDestroyedBushes: string[] = [];
  let interactedShrine: ShrineObject | undefined = undefined;
  let reachedExit = false;

  // Timers
  if (p.dashCooldown > 0) p.dashCooldown--;
  if (p.attackCooldown > 0) p.attackCooldown--;
  if (p.invincibleTimer > 0) p.invincibleTimer--;

  // 1. Dash Trigger
  const dashDuration = DASH_DURATION + (p.dashLevel - 1) * 2;
  if (input.dash && p.dashCooldown === 0 && !p.isDashing && !p.isAttacking) {
    p.isDashing = true;
    p.dashTimer = dashDuration;
    p.dashCooldown = DASH_COOLDOWN;
    p.invincibleTimer = dashDuration;
    audioEngine.playDash();
  }

  // 2. Sword Attack Trigger
  if (input.attack && p.attackCooldown === 0 && !p.isAttacking && !p.isDashing) {
    p.isAttacking = true;
    p.attackTimer = ATTACK_DURATION;
    p.attackCooldown = ATTACK_COOLDOWN;
    p.animState = 'attack';
    audioEngine.playSwordSlash();
  }

  // 3. Movement Logic
  let moveX = 0;
  let moveY = 0;

  if (input.left) moveX -= 1;
  if (input.right) moveX += 1;
  if (input.up) moveY -= 1; // Up on screen = decrease Y
  if (input.down) moveY += 1; // Down on screen = increase Y

  // Normalize diagonal movement speed
  if (moveX !== 0 && moveY !== 0) {
    moveX *= 0.7071;
    moveY *= 0.7071;
  }

  // Update facing direction
  if (Math.abs(moveX) > 0.1 || Math.abs(moveY) > 0.1) {
    if (Math.abs(moveX) > Math.abs(moveY)) {
      p.facing = moveX > 0 ? 'right' : 'left';
    } else {
      p.facing = moveY > 0 ? 'down' : 'up';
    }
  }

  const currentMoveSpeed = MOVE_SPEED + (p.speedLevel - 1) * 0.5;
  const currentDashSpeed = DASH_SPEED + (p.speedLevel - 1) * 0.5;
  const speed = p.isDashing ? currentDashSpeed : (p.isAttacking ? currentMoveSpeed * 0.3 : currentMoveSpeed);
  p.vx = moveX * speed;
  p.vy = moveY * speed;

  // Update position with Wall Collision checking
  const prevX = p.x;
  const prevY = p.y;

  p.x += p.vx;
  // Check X Wall Collision
  const pBoxX = { x: p.x, y: p.y, width: p.width, height: p.height };
  walls.forEach((w) => {
    if (checkAABB(pBoxX, w)) {
      p.x = prevX;
      p.vx = 0;
    }
  });

  p.y += p.vy;
  // Check Y Wall Collision
  const pBoxY = { x: p.x, y: p.y, width: p.width, height: p.height };
  walls.forEach((w) => {
    if (checkAABB(pBoxY, w)) {
      p.y = prevY;
      p.vy = 0;
    }
  });

  // Solid Collision against unopened chests
  currentChests.forEach((c) => {
    if (!c.isOpened && checkAABB({ x: p.x, y: p.y, width: p.width, height: p.height }, c)) {
      p.x = prevX;
      p.y = prevY;
    }
  });

  // 4. Handle Sword Attack Hits
  if (p.isAttacking) {
    p.attackTimer--;
    if (p.attackTimer <= 0) {
      p.isAttacking = false;
    }

    // Generate Sword Hitbox in front of facing direction
    const attackBox = getAttackBox(p);

    // Attack Bushes
    currentBushes.forEach((b) => {
      if (!b.isCut && checkAABB(attackBox, b)) {
        b.isCut = true;
        newlyDestroyedBushes.push(b.id);
        p.rupees += Math.floor(Math.random() * 3) + 1;
        audioEngine.playBushCut();
      }
    });

    // Attack / Open Chests
    currentChests.forEach((c) => {
      if (!c.isOpened && checkAABB(attackBox, c)) {
        c.isOpened = true;
        newlyOpenedChests.push(c.id);
        if (c.gemId && !p.collectedGemIds.includes(c.gemId)) {
          newlyCollectedGems.push(c.gemId);
        }
        p.rupees += c.rupees || 10;
        audioEngine.playChestOpen();
      }
    });

    // Attack Enemies
    currentEnemies.forEach((e) => {
      if (!e.isDead && (e.hitTimer || 0) <= 0 && checkAABB(attackBox, e)) {
        e.hp -= 1;
        e.hitTimer = 15; // flash red
        // Knockback enemy
        const kbDirX = e.x - p.x;
        const kbDirY = e.y - p.y;
        const len = Math.hypot(kbDirX, kbDirY) || 1;
        e.x += (kbDirX / len) * 24;
        e.y += (kbDirY / len) * 24;

        audioEngine.playEnemyHit();

        if (e.hp <= 0) {
          e.isDead = true;
          if (e.type === 'boss') {
            p.xp += 1000;
            p.rupees += 500;
          } else {
            p.xp += 25;
            p.rupees += 5;
          }
        }
      }
    });
  }

  // Handle Dashing Timer
  if (p.isDashing) {
    p.dashTimer--;
    if (p.dashTimer <= 0) {
      p.isDashing = false;
    }
  }

  // 5. Enemy AI & Player Damage Logic
  const playerCenter = { x: p.x + p.width / 2, y: p.y + p.height / 2 };

  currentEnemies.forEach((e) => {
    if (e.isDead) return;

    if (e.hitTimer && e.hitTimer > 0) e.hitTimer--;

    const distToPlayer = Math.hypot(playerCenter.x - (e.x + e.width / 2), playerCenter.y - (e.y + e.height / 2));

    // Enemy pursues player if inside detection radius
    const detectRadius = e.type === 'boss' ? 800 : 200;
    const speed = e.type === 'boss' ? 2.5 : 1.5;

    if (distToPlayer < detectRadius && distToPlayer > 10) {
      const dx = (playerCenter.x - (e.x + e.width / 2)) / distToPlayer;
      const dy = (playerCenter.y - (e.y + e.height / 2)) / distToPlayer;
      e.vx = dx * speed;
      e.vy = dy * speed;
      e.x += e.vx;
      e.y += e.vy;
    }

    // Damage player on contact
    const contactDist = e.type === 'boss' ? 48 : 24;
    const damage = e.type === 'boss' ? 2 : 1;
    if (distToPlayer < contactDist && p.invincibleTimer === 0) {
      p.health = Math.max(0, p.health - damage);
      p.hearts = p.health;
      p.invincibleTimer = 45; // Flash & invincibility
      // Player Knockback
      const kbX = (p.x - e.x);
      const kbY = (p.y - e.y);
      const len = Math.hypot(kbX, kbY) || 1;
      p.x += (kbX / len) * 20;
      p.y += (kbY / len) * 20;
      audioEngine.playPlayerHurt();
    }
  });

  // 6. Interact with Shrines & Chests via 'Interact' button
  if (input.interact) {
    shrines.forEach((s) => {
      const dist = Math.hypot(playerCenter.x - (s.x + 24), playerCenter.y - (s.y + 24));
      if (dist < 40) {
        interactedShrine = s;
      }
    });

    currentChests.forEach((c) => {
      const dist = Math.hypot(playerCenter.x - (c.x + 16), playerCenter.y - (c.y + 16));
      if (dist < 40 && !c.isOpened) {
        c.isOpened = true;
        newlyOpenedChests.push(c.id);
        if (c.gemId && !p.collectedGemIds.includes(c.gemId)) {
          newlyCollectedGems.push(c.gemId);
        }
        p.rupees += c.rupees || 10;
        audioEngine.playChestOpen();
      }
    });
  }

  // 7. Check Loose Gem Collections
  gems.forEach((gem) => {
    if (!p.collectedGemIds.includes(gem.id)) {
      const dist = Math.hypot(playerCenter.x - (gem.x + 12), playerCenter.y - (gem.y + 12));
      if (dist < 28) {
        newlyCollectedGems.push(gem.id);
        audioEngine.playGemCollect();
      }
    }
  });

  // 8. Check Exit Portal
  const portalDist = Math.hypot(playerCenter.x - (exitPortal.x + 32), playerCenter.y - (exitPortal.y + 32));
  
  // Check if any bosses are still alive
  const bossAlive = currentEnemies.some(e => e.type === 'boss' && !e.isDead);

  if (portalDist < 40 && !bossAlive) {
    reachedExit = true;
  }

  // 9. Animation State Update
  if (p.isAttacking) {
    p.animState = 'attack';
  } else if (p.isDashing) {
    p.animState = 'dash';
  } else if (p.invincibleTimer > 30) {
    p.animState = 'hurt';
  } else if (Math.abs(p.vx) > 0.1 || Math.abs(p.vy) > 0.1) {
    p.animState = 'walk';
    p.animFrame = (p.animFrame + 0.2) % 4;
  } else {
    p.animState = 'idle';
    p.animFrame = 0;
  }

  return {
    player: p,
    enemies: currentEnemies,
    chests: currentChests,
    bushes: currentBushes,
    collectedGems: newlyCollectedGems,
    openedChests: newlyOpenedChests,
    destroyedBushes: newlyDestroyedBushes,
    interactedShrine,
    reachedExit
  };
}

// AABB Collision Helper
function checkAABB(
  a: { x: number; y: number; width: number; height: number },
  b: { x: number; y: number; width: number; height: number }
): boolean {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

// Get Sword Attack Box
function getAttackBox(p: PlayerState) {
  const range = 28 + (p.attackRangeLevel - 1) * 8;
  switch (p.facing) {
    case 'up':
      return { x: p.x - 8, y: p.y - range, width: p.width + 16, height: range };
    case 'down':
      return { x: p.x - 8, y: p.y + p.height, width: p.width + 16, height: range };
    case 'left':
      return { x: p.x - range, y: p.y - 8, width: range, height: p.height + 16 };
    case 'right':
      return { x: p.x + p.width, y: p.y - 8, width: range, height: p.height + 16 };
  }
}

