import React, { useEffect, useRef } from 'react';
import { PlayerState, LevelDefinition, EnemyObject, ChestObject, BushObject, ShrineObject } from '../types/game';
import {
  generateTopDownHeroCatTexture,
  generateBushTexture,
  generateChestTexture,
  generateEnemyTexture,
  generateShrineTexture,
  generatePortalTexture,
  generateGemTexture
} from '../utils/pixelArt';

interface ThreeGameCanvasProps {
  level: LevelDefinition;
  player: PlayerState;
  enemies: EnemyObject[];
  chests: ChestObject[];
  bushes: BushObject[];
  shrines: ShrineObject[];
}

export const ThreeGameCanvas: React.FC<ThreeGameCanvasProps> = ({
  level,
  player,
  enemies,
  chests,
  bushes,
  shrines,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Smooth Camera Target
  const cameraRef = useRef<{ x: number; y: number }>({
    x: player.x,
    y: player.y
  });

  // Texture Caches
  const heroCatTextureCache = useRef<Map<string, HTMLCanvasElement>>(new Map());
  const chestTextureCache = useRef<Map<string, HTMLCanvasElement>>(new Map());
  const enemyTextureCache = useRef<Map<string, HTMLCanvasElement>>(new Map());
  const gemTextureCache = useRef<Map<string, HTMLCanvasElement>>(new Map());

  // Static Sprites
  const bushCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const shrineCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const portalCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Init static sprites
  useEffect(() => {
    bushCanvasRef.current = generateBushTexture().image as HTMLCanvasElement;
    shrineCanvasRef.current = generateShrineTexture().image as HTMLCanvasElement;
    portalCanvasRef.current = generatePortalTexture().image as HTMLCanvasElement;
  }, []);

  // Main 2D Flat Game Canvas Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let time = 0;

    // Responsive Canvas Resize
    const handleResize = () => {
      if (!canvas) return;
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const render = () => {
      time += 0.05;

      // 1. Smooth Camera Tracking
      const targetX = player.x + player.width / 2;
      const targetY = player.y + player.height / 2;
      cameraRef.current.x += (targetX - cameraRef.current.x) * 0.12;
      cameraRef.current.y += (targetY - cameraRef.current.y) * 0.12;

      const screenWidth = canvas.width;
      const screenHeight = canvas.height;

      const cameraX = cameraRef.current.x - screenWidth / 2;
      const cameraY = cameraRef.current.y - screenHeight / 2;

      // 2. Clear & Render Tiled Island Ground
      ctx.imageSmoothingEnabled = false;

      // Ground Background Fill
      const isGreen = level.id === 1 || level.id === 3;
      const bgFloor = isGreen ? '#4c9b38' : (level.id === 2 ? '#1a2235' : '#8b5a2b');
      ctx.fillStyle = bgFloor;
      ctx.fillRect(0, 0, screenWidth, screenHeight);

      ctx.save();
      ctx.translate(-cameraX, -cameraY);

      // Grass Texture / Tiles
      const tileSize = 64;
      const startX = Math.floor(cameraX / tileSize) * tileSize;
      const endX = cameraX + screenWidth + tileSize;
      const startY = Math.floor(cameraY / tileSize) * tileSize;
      const endY = cameraY + screenHeight + tileSize;

      for (let x = startX; x < endX; x += tileSize) {
        for (let y = startY; y < endY; y += tileSize) {
          if (isGreen) {
            // Draw tufts of grass
            ctx.fillStyle = '#5fb44c'; // Lighter green tufts
            ctx.fillRect(x + 10, y + 15, 6, 6);
            ctx.fillRect(x + 16, y + 9, 6, 6);
            
            ctx.fillStyle = '#397828'; // Darker green shadow
            ctx.fillRect(x + 40, y + 40, 8, 4);
            ctx.fillRect(x + 44, y + 36, 4, 4);
          } else {
             // Stone/dirt texture
             ctx.fillStyle = 'rgba(0,0,0,0.15)';
             ctx.fillRect(x + 10, y + 10, 10, 10);
             ctx.fillRect(x + 40, y + 30, 14, 14);
          }
        }
      }

      // 3. Render World Walls & Water Obstacles
      level.walls.forEach((w) => {
        if (w.type === 'water') {
          // Lush cyan water with bright ripples
          ctx.fillStyle = '#2bb3c0';
          ctx.fillRect(w.x, w.y, w.width, w.height);
          // Water ripples
          ctx.fillStyle = '#6ee5e0';
          for (let ry = w.y + 12; ry < w.y + w.height - 12; ry += 24) {
            for (let rx = w.x + 8; rx < w.x + w.width - 8; rx += 32) {
               const waveX = rx + Math.sin(time * 2 + ry) * 6;
               ctx.fillRect(waveX, ry, 12, 4);
            }
          }
          // Water border (soft dirt/sand edge)
          ctx.strokeStyle = '#c4aa73';
          ctx.lineWidth = 4;
          ctx.strokeRect(w.x + 2, w.y + 2, w.width - 4, w.height - 4);
        } else if (w.type === 'tree') {
          // SoM style fluffy trees
          ctx.fillStyle = '#1e5928'; // Dark shadow base
          ctx.fillRect(w.x + 4, w.y + 16, w.width - 8, w.height - 16);
          
          ctx.fillStyle = '#2e8b3e'; // Mid green
          ctx.beginPath();
          ctx.arc(w.x + w.width/2, w.y + w.height/2, w.width/1.6, 0, Math.PI*2);
          ctx.fill();

          ctx.fillStyle = '#4cbf5a'; // Highlight
          ctx.beginPath();
          ctx.arc(w.x + w.width/2 - 6, w.y + w.height/2 - 6, w.width/2.2, 0, Math.PI*2);
          ctx.fill();
        } else if (w.type === 'ruin') {
          // Light stone Ruins
          ctx.fillStyle = '#b0b5b0';
          ctx.fillRect(w.x, w.y, w.width, w.height);
          ctx.fillStyle = '#dcdfdc';
          ctx.fillRect(w.x + 4, w.y + 4, w.width - 8, w.height - 8);
          // Stone block lines
          ctx.strokeStyle = '#8a8f8a';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(w.x, w.y + w.height/2);
          ctx.lineTo(w.x + w.width, w.y + w.height/2);
          ctx.moveTo(w.x + w.width/2, w.y);
          ctx.lineTo(w.x + w.width/2, w.y + w.height);
          ctx.stroke();
        } else { // rock
          // Earthy brown stones
          ctx.fillStyle = '#7a5436';
          ctx.beginPath();
          ctx.roundRect(w.x, w.y, w.width, w.height, 12);
          ctx.fill();
          ctx.fillStyle = '#a6774e';
          ctx.beginPath();
          ctx.roundRect(w.x + 4, w.y + 4, w.width - 8, w.height - 12, 8);
          ctx.fill();
        }
      });

      // 4. Render Exit Dungeon Portal
      const bossAlive = enemies.some(e => e.type === 'boss' && !e.isDead);
      
      if (portalCanvasRef.current && !bossAlive) {
        const px = level.exitPortal.x;
        const py = level.exitPortal.y;
        ctx.save();
        ctx.translate(px + 32, py + 32);
        ctx.rotate(time * 0.5);
        ctx.drawImage(portalCanvasRef.current, -32, -32, 64, 64);
        ctx.restore();

        // Portal Marker Text
        ctx.fillStyle = '#a855f7';
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('DUNGEON PORTAL', px + 32, py - 10);
      }

      // 5. Render Shrines
      shrines.forEach((s) => {
        if (shrineCanvasRef.current) {
          ctx.drawImage(shrineCanvasRef.current, s.x, s.y, 48, 48);
          // Floating Shrine Title Tag
          ctx.fillStyle = '#38bdf8';
          ctx.font = 'bold 10px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(s.title, s.x + 24, s.y - 8);
        }
      });

      // 6. Render Cuttable Bushes
      bushes.forEach((b) => {
        if (!b.isCut && bushCanvasRef.current) {
          ctx.drawImage(bushCanvasRef.current, b.x, b.y, 32, 32);
        }
      });

      // 7. Render Treasure Chests
      chests.forEach((c) => {
        const texKey = `chest_${c.isOpened}`;
        let cImg = chestTextureCache.current.get(texKey);
        if (!cImg) {
          cImg = generateChestTexture(c.isOpened).image as HTMLCanvasElement;
          chestTextureCache.current.set(texKey, cImg);
        }

        if (c.isOpened) {
          // Open Golden Glow
          const grad = ctx.createRadialGradient(c.x + 16, c.y + 16, 2, c.x + 16, c.y + 16, 24);
          grad.addColorStop(0, 'rgba(245, 158, 11, 0.4)');
          grad.addColorStop(1, 'transparent');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(c.x + 16, c.y + 16, 24, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.drawImage(cImg, c.x, c.y, 32, 32);
      });

      // 8. Render Career Gems floating over ground
      level.gems.forEach((g) => {
        if (!player.collectedGemIds.includes(g.id)) {
          let gImg = gemTextureCache.current.get(g.careerId);
          if (!gImg) {
            gImg = generateGemTexture('#10b981').image as HTMLCanvasElement;
            gemTextureCache.current.set(g.careerId, gImg);
          }
          const hoverY = g.y + Math.sin(time * 3) * 5;
          ctx.drawImage(gImg, g.x, hoverY, 32, 32);
        }
      });

      // 9. Render Enemies
      enemies.forEach((e) => {
        if (!e.isDead) {
          let eImg = enemyTextureCache.current.get(e.type);
          if (!eImg) {
            eImg = generateEnemyTexture(e.type).image as HTMLCanvasElement;
            enemyTextureCache.current.set(e.type, eImg);
          }

          // Enemy Shadow
          ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
          ctx.beginPath();
          ctx.ellipse(e.x + e.width / 2, e.y + e.height - 2, e.width * 0.4, e.height * 0.15, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.drawImage(eImg, e.x, e.y, e.width, e.height);

          // Enemy HP Bar if damaged
          if (e.hp < e.maxHp) {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
            ctx.fillRect(e.x + 2, e.y - 8, e.width - 4, 5);
            ctx.fillStyle = '#ef4444';
            ctx.fillRect(e.x + 3, e.y - 7, (e.hp / e.maxHp) * (e.width - 6), 3);
          }
        }
      });

      // 10. Render Hero Cat
      const isVisible = !(player.invincibleTimer > 0 && Math.floor(player.invincibleTimer / 4) % 2 === 0);

      if (isVisible) {
        // Player Shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.beginPath();
        ctx.ellipse(player.x + 16, player.y + 30, 14, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        // Dash Trail
        if (player.dashTimer > 0) {
          ctx.globalAlpha = 0.4;
          ctx.fillStyle = '#a855f7';
          ctx.fillRect(player.x - player.vx * 3, player.y - player.vy * 3, 32, 32);
          ctx.globalAlpha = 1.0;
        }

        // Cat Sprite Texture
        const key = `${player.facing}_${player.isAttacking}_${Math.floor(player.animFrame)}`;
        let catImg = heroCatTextureCache.current.get(key);
        if (!catImg) {
          catImg = generateTopDownHeroCatTexture(player.facing, player.isAttacking, Math.floor(player.animFrame)).image as HTMLCanvasElement;
          heroCatTextureCache.current.set(key, catImg);
        }

        ctx.drawImage(catImg, player.x - 8, player.y - 8, 48, 48);

        // Impactful White Sword Slash Arc Visual Effect
        if (player.isAttacking || player.attackTimer > 0) {
          const cx = player.x + 16;
          const cy = player.y + 16;

          // Offset arc origin in front of player
          let slashX = cx;
          let slashY = cy;
          let startAngle = 0;
          let endAngle = 0;

          if (player.facing === 'down') {
            slashY += 16;
            startAngle = Math.PI * 0.15;
            endAngle = Math.PI * 0.85;
          } else if (player.facing === 'up') {
            slashY -= 16;
            startAngle = Math.PI * 1.15;
            endAngle = Math.PI * 1.85;
          } else if (player.facing === 'left') {
            slashX -= 16;
            startAngle = Math.PI * 0.65;
            endAngle = Math.PI * 1.35;
          } else { // right
            slashX += 16;
            startAngle = Math.PI * 1.65;
            endAngle = Math.PI * 2.35;
          }

          const attackProgress = Math.min(1, Math.max(0, 1 - (player.attackTimer / 12)));
          const currentEnd = startAngle + (endAngle - startAngle) * Math.min(1, attackProgress * 1.5);

          // 1. Outer Cyan Bloom Glow
          ctx.shadowColor = '#06b6d4';
          ctx.shadowBlur = 12;

          ctx.strokeStyle = 'rgba(56, 189, 248, 0.6)';
          ctx.lineWidth = 12;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(slashX, slashY, 26, startAngle, currentEnd);
          ctx.stroke();

          // 2. Bright White Core Arc Wave
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.arc(slashX, slashY, 26, startAngle, currentEnd);
          ctx.stroke();

          // 3. Filled White Crescent Sweep
          ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
          ctx.beginPath();
          ctx.arc(slashX, slashY, 28, startAngle, currentEnd, false);
          ctx.arc(slashX, slashY, 14, currentEnd, startAngle, true);
          ctx.closePath();
          ctx.fill();

          // 4. Radiating Slash Sparks
          ctx.fillStyle = '#ffffff';
          for (let i = 0; i < 4; i++) {
            const sparkAngle = startAngle + (currentEnd - startAngle) * (i / 3);
            const sparkDist = 30 + Math.sin(time * 10 + i) * 4;
            const spX = slashX + Math.cos(sparkAngle) * sparkDist;
            const spY = slashY + Math.sin(sparkAngle) * sparkDist;

            ctx.beginPath();
            ctx.arc(spX, spY, 2.5, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.shadowBlur = 0;
        }
      }

      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [level, player, enemies, chests, bushes, shrines]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-slate-950">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};
