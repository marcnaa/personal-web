import * as Phaser from "phaser";

export type GameControl = "left" | "right" | "jump";

export type GrassGameHandle = {
  destroy: () => void;
  restart: () => void;
  sendInput: (control: GameControl, active: boolean) => void;
};

type GrassGameOptions = {
  parent: HTMLElement;
  onReady: () => void;
  onScore: (score: number) => void;
  onGameOver: (score: number) => void;
};

type PlatformKind = "normal" | "moving" | "fading";

/** Viewport un poco más estrecho que 16:9 clásico (ratio igual al anterior 720×520). */
const gameWidth = 600;
const gameHeight = Math.round((520 * gameWidth) / 720);
const startY = 420;

/** Distancia vertical fija entre el centro de una fila y la siguiente (misma siempre). */
const ROW_STEP = 96;

/** Plataforma inicial bajo el jugador. */
const START_PLATFORM_Y = startY + 58;

/** Filas por “nivel” (banda de dificultad: tipos de plataforma, no el hueco). */
const ROWS_PER_BAND = 24;

/** Carriles horizontales (centro en px) — patrón legible, no aleatorio. */
const LANE_CENTERS = [90, 190, 300, 410, 510];

const toSvgData = (svg: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;

const platformSvgs: Record<PlatformKind, string> = {
  normal: `
    <svg xmlns="http://www.w3.org/2000/svg" width="124" height="28" viewBox="0 0 124 28">
      <defs>
        <linearGradient id="grass" x1="0" x2="0" y1="2" y2="18">
          <stop offset="0" stop-color="#a7f45f"/>
          <stop offset="0.54" stop-color="#69d834"/>
          <stop offset="1" stop-color="#37a326"/>
        </linearGradient>
        <linearGradient id="earth" x1="0" x2="0" y1="13" y2="27">
          <stop offset="0" stop-color="#b4773b"/>
          <stop offset="1" stop-color="#7d4a28"/>
        </linearGradient>
        <filter id="shadow" x="-10%" y="-20%" width="120%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="1.4" flood-color="#1b6b36" flood-opacity="0.28"/>
        </filter>
      </defs>
      <g filter="url(#shadow)">
        <path d="M8 9C14 3 31 3 45 5C53 1 70 1 79 5C94 2 111 4 117 10C121 15 117 21 108 22H16C7 22 3 14 8 9Z" fill="url(#earth)"/>
        <path d="M8 7C14 1 31 1 45 3C53 -1 70 -1 79 3C94 0 111 2 117 8C121 13 117 18 108 19H16C7 19 3 12 8 7Z" fill="url(#grass)" stroke="#237c24" stroke-width="1.4"/>
        <path d="M18 8C35 11 53 8 70 9C84 10 98 10 111 8" fill="none" stroke="#cbff82" stroke-width="2.2" stroke-linecap="round" opacity="0.6"/>
        <path d="M18 20C28 24 37 21 46 23C59 26 71 22 83 23C92 24 101 23 108 20" fill="none" stroke="#5b331c" stroke-width="1.5" stroke-linecap="round" opacity="0.32"/>
      </g>
    </svg>
  `,
  moving: `
    <svg xmlns="http://www.w3.org/2000/svg" width="124" height="28" viewBox="0 0 124 28">
      <defs>
        <linearGradient id="grass" x1="0" x2="0" y1="2" y2="18">
          <stop offset="0" stop-color="#b7fb75"/>
          <stop offset="0.55" stop-color="#75df3b"/>
          <stop offset="1" stop-color="#38a92a"/>
        </linearGradient>
        <linearGradient id="earth" x1="0" x2="0" y1="13" y2="27">
          <stop offset="0" stop-color="#9a7140"/>
          <stop offset="1" stop-color="#684426"/>
        </linearGradient>
        <filter id="shadow" x="-10%" y="-20%" width="120%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="1.4" flood-color="#0b6a7f" flood-opacity="0.24"/>
        </filter>
      </defs>
      <g filter="url(#shadow)">
        <path d="M8 9C14 3 31 3 45 5C53 1 70 1 79 5C94 2 111 4 117 10C121 15 117 21 108 22H16C7 22 3 14 8 9Z" fill="url(#earth)"/>
        <path d="M8 7C14 1 31 1 45 3C53 -1 70 -1 79 3C94 0 111 2 117 8C121 13 117 18 108 19H16C7 19 3 12 8 7Z" fill="url(#grass)" stroke="#1e8a2b" stroke-width="1.4"/>
        <path d="M18 8C35 11 53 8 70 9C84 10 98 10 111 8" fill="none" stroke="#d8ff91" stroke-width="2.2" stroke-linecap="round" opacity="0.62"/>
        <path d="M43 21H81" stroke="#61d8ee" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
        <path d="M54 22L60 18L66 22M68 22L74 18L80 22" fill="none" stroke="#dffaff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
      </g>
    </svg>
  `,
  fading: `
    <svg xmlns="http://www.w3.org/2000/svg" width="124" height="28" viewBox="0 0 124 28">
      <defs>
        <linearGradient id="grass" x1="0" x2="0" y1="2" y2="18">
          <stop offset="0" stop-color="#f7ee8a"/>
          <stop offset="0.55" stop-color="#d6db49"/>
          <stop offset="1" stop-color="#8bb63a"/>
        </linearGradient>
        <linearGradient id="earth" x1="0" x2="0" y1="13" y2="27">
          <stop offset="0" stop-color="#b98754"/>
          <stop offset="1" stop-color="#6f4931"/>
        </linearGradient>
        <filter id="shadow" x="-10%" y="-20%" width="120%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="1.4" flood-color="#6d6a1e" flood-opacity="0.2"/>
        </filter>
      </defs>
      <g filter="url(#shadow)" opacity="0.9">
        <path d="M8 9C14 3 31 3 45 5C53 1 70 1 79 5C94 2 111 4 117 10C121 15 117 21 108 22H16C7 22 3 14 8 9Z" fill="url(#earth)"/>
        <path d="M8 7C14 1 31 1 45 3C53 -1 70 -1 79 3C94 0 111 2 117 8C121 13 117 18 108 19H16C7 19 3 12 8 7Z" fill="url(#grass)" stroke="#7c9c2b" stroke-width="1.4"/>
        <path d="M19 8C33 11 49 8 64 9C78 10 93 10 108 8" fill="none" stroke="#fff5ad" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>
        <path d="M28 21H39M52 22H64M77 21H94" stroke="#fff0a5" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
      </g>
    </svg>
  `,
};

function bandFromRow(rowIndex: number): number {
  return Math.floor(rowIndex / ROWS_PER_BAND);
}

class GrassClimberScene extends Phaser.Scene {
  private controls: Record<GameControl, boolean> = { left: false, right: false, jump: false };
  private cursors?: Phaser.Types.Input.Keyboard.CursorKeys;
  private keys?: Record<"a" | "d", Phaser.Input.Keyboard.Key>;
  /** Siguiente fila a generar (0 = primera por encima de la plataforma de salida). */
  private nextRowIndex = 0;
  /** Posición Y de la siguiente fila a crear (subiendo = Y decrece). */
  private nextPlatformY = START_PLATFORM_Y - ROW_STEP;
  private platforms!: Phaser.Physics.Arcade.Group;
  private player!: Phaser.Physics.Arcade.Sprite;
  private score = 0;
  private gameOver = false;

  constructor(private options: GrassGameOptions) {
    super("GrassClimberScene");
  }

  preload() {
    this.load.svg("goat", "/Goat.svg", { width: 88, height: 88 });
    (Object.entries(platformSvgs) as Array<[PlatformKind, string]>).forEach(([kind, svg]) => {
      this.load.image(`platform-${kind}`, toSvgData(svg));
    });
  }

  create() {
    this.createSceneTextures();
    this.addBackdrop();

    this.score = 0;
    this.gameOver = false;
    this.controls = { left: false, right: false, jump: false };
    this.nextRowIndex = 0;
    this.nextPlatformY = START_PLATFORM_Y - ROW_STEP;
    this.physics.world.setBounds(0, -1000000, gameWidth, 1000000 + gameHeight + 200);
    this.cameras.main.setBounds(0, -1000000, gameWidth, 1000000 + gameHeight);
    this.cameras.main.setScroll(0, 0);

    this.platforms = this.physics.add.group({ allowGravity: false, immovable: true });
    this.addPlatform(gameWidth / 2, START_PLATFORM_Y, "normal", true);
    this.ensurePlatforms();

    this.player = this.physics.add.sprite(gameWidth / 2, startY, "goat");
    this.player.setDepth(6);
    this.player.setMaxVelocity(340, 920);
    this.player.setCircle(24, 20, 20);
    this.player.setCollideWorldBounds(false);
    this.player.setBounce(0);

    this.physics.add.collider(
      this.player,
      this.platforms,
      (_, platform) => {
        this.handlePlatformLanding(platform as Phaser.Physics.Arcade.Sprite);
      },
      this.platformCollideProcess,
      this,
    );

    this.cursors = this.input.keyboard?.createCursorKeys();
    this.keys = this.input.keyboard?.addKeys({
      a: Phaser.Input.Keyboard.KeyCodes.A,
      d: Phaser.Input.Keyboard.KeyCodes.D,
    }) as Record<"a" | "d", Phaser.Input.Keyboard.Key> | undefined;

    /** Evita que las flechas/espacio hagan scroll de la página (y cierren el juego) mientras se juega. */
    this.input.keyboard?.addCapture("LEFT,RIGHT,UP,DOWN,SPACE,A,D");

    this.options.onScore(0);
    this.options.onReady();
  }

  update() {
    if (this.gameOver) {
      return;
    }

    this.updateMovement();
    this.updateCamera();
    this.ensurePlatforms();
    this.updatePlatforms();
    this.updateScore();
    this.checkGameOver();
  }

  setControl(control: GameControl, active: boolean) {
    if (this.gameOver) {
      return;
    }

    this.controls[control] = active;
  }

  restartGame() {
    this.scene.restart();
  }

  private createSceneTextures() {
    this.createCanvasTexture("cloud-soft", 220, 96, (ctx, width, height) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
      ctx.beginPath();
      ctx.ellipse(72, 58, 54, 22, 0, 0, Math.PI * 2);
      ctx.ellipse(108, 43, 42, 30, 0, 0, Math.PI * 2);
      ctx.ellipse(145, 57, 50, 23, 0, 0, Math.PI * 2);
      ctx.ellipse(94, 64, 78, 18, 0, 0, Math.PI * 2);
      ctx.fill();

      const glow = ctx.createLinearGradient(0, 30, 0, height);
      glow.addColorStop(0, "rgba(255, 255, 255, 0.28)");
      glow.addColorStop(1, "rgba(120, 190, 225, 0.16)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.ellipse(width / 2, 62, 88, 22, 0, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  private createCanvasTexture(
    key: string,
    width: number,
    height: number,
    paint: (ctx: CanvasRenderingContext2D, width: number, height: number) => void,
  ) {
    if (this.textures.exists(key)) {
      return;
    }

    const texture = this.textures.createCanvas(key, width, height);
    if (!texture) {
      return;
    }

    paint(texture.context, width, height);
    texture.refresh();
  }

  private addBackdrop() {
    const hills = this.add.graphics();
    hills.setDepth(-25);
    hills.setScrollFactor(0);
    hills.fillStyle(0x74d48e, 0.18);
    hills.fillEllipse(110, gameHeight + 34, 430, 142);
    hills.fillStyle(0x4fb77f, 0.14);
    hills.fillEllipse(440, gameHeight + 48, 520, 170);

    [
      { x: 92, y: 88, scale: 0.58, alpha: 0.56, scroll: 0.05, drift: 18, duration: 8500 },
      { x: 446, y: 132, scale: 0.78, alpha: 0.46, scroll: 0.09, drift: -22, duration: 10200 },
      { x: 276, y: -76, scale: 0.64, alpha: 0.38, scroll: 0.16, drift: 16, duration: 9400 },
      { x: 548, y: -236, scale: 0.72, alpha: 0.34, scroll: 0.18, drift: -14, duration: 11200 },
      { x: 52, y: -392, scale: 0.48, alpha: 0.32, scroll: 0.22, drift: 12, duration: 9800 },
    ].forEach((cloud) => this.addCloud(cloud));

    for (let i = 0; i < 18; i++) {
      const x = 34 + ((i * 71) % (gameWidth - 68));
      const y = 28 + ((i * 53) % (gameHeight - 72));
      const mote = this.add.circle(x, y, 1.1 + (i % 3) * 0.35, 0xffffff, 0.16 + (i % 4) * 0.035);
      mote.setDepth(-12);
      mote.setScrollFactor(0.12 + (i % 5) * 0.03);
      this.tweens.add({
        targets: mote,
        y: y - 18 - (i % 4) * 4,
        alpha: mote.alpha * 0.42,
        duration: 2500 + (i % 6) * 420,
        delay: (i % 7) * 180,
        ease: "Sine.easeInOut",
        repeat: -1,
        yoyo: true,
      });
    }
  }

  private addCloud(cloud: { x: number; y: number; scale: number; alpha: number; scroll: number; drift: number; duration: number }) {
    const sprite = this.add.image(cloud.x, cloud.y, "cloud-soft");
    sprite.setDepth(-18);
    sprite.setScale(cloud.scale);
    sprite.setAlpha(cloud.alpha);
    sprite.setScrollFactor(cloud.scroll);

    this.tweens.add({
      targets: sprite,
      x: cloud.x + cloud.drift,
      duration: cloud.duration,
      ease: "Sine.easeInOut",
      repeat: -1,
      yoyo: true,
    });
  }

  private addPlatform(
    x: number,
    y: number,
    kind: PlatformKind,
    stable = false,
    moveRange = 88,
    rowIndex = 0,
  ) {
    const platform = this.physics.add.sprite(x, y, `platform-${kind}`);
    platform.setDepth(3);
    platform.setImmovable(true);
    platform.setData("kind", kind);
    platform.setData("isFading", false);
    platform.setData("homeX", x);
    platform.setData("range", moveRange);

    const body = platform.body as Phaser.Physics.Arcade.Body;
    body.allowGravity = false;
    /** Colision solo en la franja superior y mas estrecha que el dibujo. */
    body.setSize(74, 8);
    body.setOffset(25, 5);

    platform.setAlpha(kind === "fading" ? 0.86 : 1);

    if (kind === "moving" && !stable) {
      platform.setVelocityX((rowIndex & 1) === 0 ? 58 : -58);
      this.tweens.add({
        targets: platform,
        y: y + 4,
        duration: 1200 + (rowIndex % 3) * 140,
        delay: (rowIndex % 4) * 120,
        ease: "Sine.easeInOut",
        repeat: -1,
        yoyo: true,
      });
    }

    if (kind === "fading") {
      this.tweens.add({
        targets: platform,
        alpha: 0.66,
        duration: 1050,
        delay: (rowIndex % 5) * 130,
        ease: "Sine.easeInOut",
        repeat: -1,
        yoyo: true,
      });
    }

    this.platforms.add(platform);
    return platform;
  }

  /**
   * Posición X determinística: zigzag entre carriles + pequeño jitter fijo por fila
   * (siempre el mismo en cada partida para esa fila).
   */
  private xForRow(rowIndex: number): number {
    const pattern = [1, 3, 0, 4, 2, 3, 1, 4, 0, 2, 3, 1];
    const lanePick = pattern[rowIndex % pattern.length];
    const base = LANE_CENTERS[lanePick] ?? LANE_CENTERS[2];
    const jitter = ((rowIndex * 19) % 25) - 12;
    return Phaser.Math.Clamp(base + jitter, 60, gameWidth - 60);
  }

  /**
   * Plataforma unidireccional: al subir se atraviesa; al caer solo aterriza por arriba.
   * Cuerpo estrecho reduce choques por los lados.
   */
  private platformCollideProcess(object1: unknown, object2: unknown): boolean {
    const pl = object1 as Phaser.Physics.Arcade.Sprite;
    const plat = object2 as Phaser.Physics.Arcade.Sprite;
    const pb = plat.body as Phaser.Physics.Arcade.Body;
    const body = pl.body as Phaser.Physics.Arcade.Body;

    if (body.velocity.y < 0) {
      return body.bottom <= pb.top + 10;
    }

    return true;
  }

  /** Tipo de plataforma según fila y banda: espaciado no cambia, solo comportamiento. */
  private kindForRow(rowIndex: number, band: number): PlatformKind {
    if (band < 1) {
      return "normal";
    }

    if (band >= 2 && rowIndex % 17 === 11) {
      return "fading";
    }

    if (band >= 1 && rowIndex % 9 === 5) {
      return "moving";
    }

    return "normal";
  }

  private ensurePlatforms() {
    const cameraTop = this.cameras.main.scrollY;
    const lookAhead = 320;

    while (this.nextPlatformY > cameraTop - lookAhead) {
      const band = bandFromRow(this.nextRowIndex);
      const kind = this.kindForRow(this.nextRowIndex, band);
      const x = this.xForRow(this.nextRowIndex);
      const moveRange = 72 + (band % 4) * 10;

      this.addPlatform(x, this.nextPlatformY, kind, false, moveRange, this.nextRowIndex);

      this.nextRowIndex += 1;
      this.nextPlatformY -= ROW_STEP;
    }
  }

  private updateCamera() {
    const camera = this.cameras.main;
    const targetScrollY = this.player.y - gameHeight * 0.42;

    if (targetScrollY < camera.scrollY) {
      camera.scrollY = Phaser.Math.Linear(camera.scrollY, targetScrollY, 0.1);
    }
  }

  private updateMovement() {
    const body = this.player.body as Phaser.Physics.Arcade.Body;
    const left = Boolean(this.cursors?.left.isDown || this.keys?.a.isDown || this.controls.left);
    const right = Boolean(this.cursors?.right.isDown || this.keys?.d.isDown || this.controls.right);
    const targetVelocity = left && !right ? -300 : right && !left ? 300 : 0;
    const lerp = targetVelocity === 0 ? 0.18 : 0.24;

    body.setVelocityX(Phaser.Math.Linear(body.velocity.x, targetVelocity, lerp));

    if (targetVelocity === 0 && Math.abs(body.velocity.x) < 8) {
      body.setVelocityX(0);
    }

    if (targetVelocity < 0) {
      this.player.setFlipX(false);
    } else if (targetVelocity > 0) {
      this.player.setFlipX(true);
    }

    const lean = Phaser.Math.Clamp(body.velocity.x / 300, -1, 1) * 5;
    this.player.setAngle(Phaser.Math.Linear(this.player.angle, lean, 0.16));

    if (this.player.x < -36) {
      this.player.x = gameWidth + 36;
    } else if (this.player.x > gameWidth + 36) {
      this.player.x = -36;
    }
  }

  private updatePlatforms() {
    const bottomLimit = this.cameras.main.scrollY + gameHeight + 180;

    (this.platforms.getChildren() as Phaser.Physics.Arcade.Sprite[]).forEach((platform) => {
      if (!platform.active) {
        return;
      }

      if (platform.getData("kind") === "moving") {
        const body = platform.body as Phaser.Physics.Arcade.Body | null;
        const homeX = platform.getData("homeX") as number;
        const range = platform.getData("range") as number;

        if (body && (platform.x < homeX - range || platform.x > homeX + range)) {
          platform.setVelocityX(body.velocity.x * -1);
        }
      }

      if (platform.y > bottomLimit) {
        platform.destroy();
      }
    });
  }

  private updateScore() {
    const nextScore = Math.max(this.score, Math.floor((startY - this.player.y) / 10));

    if (nextScore !== this.score) {
      this.score = nextScore;
      this.options.onScore(this.score);
    }
  }

  private handlePlatformLanding(platform: Phaser.Physics.Arcade.Sprite) {
    const body = this.player.body as Phaser.Physics.Arcade.Body;
    const platBody = platform.body as Phaser.Physics.Arcade.Body;

    if (body.velocity.y < 0 || body.bottom > platBody.top + 14) {
      return;
    }

    body.setVelocityY(-640);
    this.emitLandingFeedback(platform);

    if (platform.getData("kind") === "fading" && !platform.getData("isFading")) {
      platform.setData("isFading", true);
      this.tweens.add({
        targets: platform,
        alpha: 0,
        y: platform.y + 18,
        duration: 620,
        ease: "Sine.easeIn",
        onComplete: () => platform.destroy(),
      });
    }
  }

  private emitLandingFeedback(platform: Phaser.Physics.Arcade.Sprite) {
    /** Temblor mínimo: la squash-stretch y el polvo ya dan el feedback, evitamos el tembleque continuo. */
    this.cameras.main.shake(45, 0.0005);
    this.tweens.killTweensOf(this.player);
    this.player.setScale(1.07, 0.93);
    this.tweens.add({
      targets: this.player,
      scaleX: 1,
      scaleY: 1,
      duration: 180,
      ease: "Back.easeOut",
    });

    for (let i = 0; i < 6; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const puff = this.add.circle(
        platform.x + side * (18 + i * 3),
        platform.y - 5 + (i % 3) * 2,
        3 + (i % 2),
        0xffffff,
        0.4,
      );
      puff.setDepth(5);
      this.tweens.add({
        targets: puff,
        x: puff.x + side * (10 + i * 4),
        y: puff.y - 16 - i * 2,
        alpha: 0,
        scale: 1.8,
        duration: 320 + i * 24,
        ease: "Sine.easeOut",
        onComplete: () => puff.destroy(),
      });
    }
  }

  private checkGameOver() {
    const cameraBottom = this.cameras.main.scrollY + gameHeight;

    if (this.player.y <= cameraBottom + 64) {
      return;
    }

    this.gameOver = true;
    this.controls = { left: false, right: false, jump: false };
    this.physics.pause();
    this.tweens.killTweensOf(this.player);
    this.player.setVelocity(0, 0);
    this.player.setAngle(0);
    this.cameras.main.shake(110, 0.0016);
    this.options.onGameOver(this.score);
  }
}

export function createGrassClimberGame(options: GrassGameOptions): GrassGameHandle {
  const scene = new GrassClimberScene(options);
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: options.parent,
    width: gameWidth,
    height: gameHeight,
    transparent: true,
    input: {
      mouse: {
        preventDefaultWheel: false,
      },
    },
    physics: {
      default: "arcade",
      arcade: {
        debug: false,
        gravity: { y: 1050, x: 0 },
      },
    },
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      width: gameWidth,
      height: gameHeight,
    },
    scene,
  });

  return {
    destroy: () => game.destroy(true),
    restart: () => scene.restartGame(),
    sendInput: (control, active) => scene.setControl(control, active),
  };
}
