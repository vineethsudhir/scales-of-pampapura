export interface InputHandlers {
  onInteract(): void;
  onSecondary(): void;
  onTrade(): void;
  onMap(): void;
  onLedger(): void;
  onWonders(): void;
  onWork(): void;
  onStory(): void;
  onEndDay(): void;
  onBack(): void;
  onToggleHandheld(): void;
  onMenuKey?(key: string, shift: boolean, repeat: boolean): boolean;
}

export class InputController {
  private keys = new Set<string>();
  private dpadDirs = new Set<string>();
  private touchActive = false;
  private touchOrigin = { x: 0, y: 0 };
  private touchVec = { x: 0, y: 0 };

  constructor(canvas: HTMLCanvasElement, deck: HTMLElement | null, handlers: InputHandlers) {
    addEventListener('keydown', (e) => {
      const target = e.target;
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
        if (e.key === 'Escape') { e.preventDefault(); target.blur(); }
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (handlers.onMenuKey?.(k, e.shiftKey, e.repeat)) {
        e.preventDefault();
        return;
      }
      if ((k === ' ' || k === 'enter') && target instanceof HTMLElement && target.closest('button, a, summary, [data-act]')) return;
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
      this.keys.add(k);
      if (e.repeat) return;
      if (k === 'e' || k === ' ' || k === 'enter') handlers.onInteract();
      else if (k === 't') handlers.onTrade();
      else if (k === 'f') handlers.onWork();
      else if (k === 'o') handlers.onStory();
      else if (k === 'm') handlers.onMap();
      else if (k === 'l') handlers.onLedger();
      else if (k === 'k') handlers.onWonders();
      else if (k === 'n') handlers.onEndDay();
      else if (k === 'escape' || k === 'b') handlers.onBack();
    });

    addEventListener('keyup', (e) => {
      this.keys.delete(e.key.toLowerCase());
    });

    addEventListener('blur', () => {
      this.keys.clear();
      this.dpadDirs.clear();
      this.touchActive = false;
      this.touchVec.x = 0;
      this.touchVec.y = 0;
    });

    // Touch drag virtual stick on the 3D screen (when not using handheld deck)
    canvas.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch' && e.button !== 0) return;
      this.touchActive = true;
      this.touchOrigin = { x: e.clientX, y: e.clientY };
      this.touchVec = { x: 0, y: 0 };
    });

    addEventListener('pointermove', (e) => {
      if (!this.touchActive) return;
      const dx = e.clientX - this.touchOrigin.x;
      const dy = e.clientY - this.touchOrigin.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 10) {
        this.touchVec = { x: 0, y: 0 };
        return;
      }
      const scale = Math.min(1, dist / 48);
      this.touchVec = { x: (dx / dist) * scale, y: (dy / dist) * scale };
    });

    const endTouch = () => {
      this.touchActive = false;
      this.touchVec = { x: 0, y: 0 };
    };
    addEventListener('pointerup', endTouch);
    addEventListener('pointercancel', endTouch);

    // Handheld GameBoy emulator D-Pad + A/B/Select/Start bindings
    if (deck) {
      const dpad = deck.querySelector<HTMLElement>('#hh-dpad');
      const setDirFromPoint = (clientX: number, clientY: number) => {
        if (!dpad) return;
        const r = dpad.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = clientX - cx;
        const dy = clientY - cy;
        this.dpadDirs.clear();
        if (Math.hypot(dx, dy) < 10) return;
        if (Math.abs(dx) > Math.abs(dy) * 0.45) this.dpadDirs.add(dx < 0 ? 'left' : 'right');
        if (Math.abs(dy) > Math.abs(dx) * 0.45) this.dpadDirs.add(dy < 0 ? 'up' : 'down');
        this.syncDpadClasses(dpad);
      };

      if (dpad) {
        let dpadPointer: number | null = null;
        dpad.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          dpadPointer = e.pointerId;
          dpad.setPointerCapture(e.pointerId);
          setDirFromPoint(e.clientX, e.clientY);
        });
        dpad.addEventListener('pointermove', (e) => {
          if (dpadPointer !== e.pointerId) return;
          setDirFromPoint(e.clientX, e.clientY);
        });
        const releaseDpad = (e: PointerEvent) => {
          if (dpadPointer !== e.pointerId) return;
          dpadPointer = null;
          this.dpadDirs.clear();
          this.syncDpadClasses(dpad);
        };
        dpad.addEventListener('pointerup', releaseDpad);
        dpad.addEventListener('pointercancel', releaseDpad);
      }

      deck.addEventListener('click', (e) => {
        const btn = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-hh]');
        if (!btn) return;
        switch (btn.dataset.hh) {
          case 'a':
            handlers.onInteract();
            break;
          case 'b':
            handlers.onSecondary();
            break;
          case 'select':
            handlers.onMap();
            break;
          case 'start':
            handlers.onLedger();
            break;
          case 'work':
            handlers.onWork();
            break;
          case 'endday':
            handlers.onEndDay();
            break;
          case 'handheld-exit':
            handlers.onToggleHandheld();
            break;
        }
      });
    }
  }

  private syncDpadClasses(dpad: HTMLElement) {
    dpad.querySelectorAll<HTMLElement>('[data-dir]').forEach((el) => {
      el.classList.toggle('active', this.dpadDirs.has(el.dataset.dir ?? ''));
    });
  }

  getMoveVector(): { x: number; z: number } {
    let x = 0;
    let z = 0;
    if (this.keys.has('w') || this.keys.has('arrowup') || this.dpadDirs.has('up')) z -= 1;
    if (this.keys.has('s') || this.keys.has('arrowdown') || this.dpadDirs.has('down')) z += 1;
    if (this.keys.has('a') || this.keys.has('arrowleft') || this.dpadDirs.has('left')) x -= 1;
    if (this.keys.has('d') || this.keys.has('arrowright') || this.dpadDirs.has('right')) x += 1;

    if (x === 0 && z === 0 && this.touchActive) {
      x = this.touchVec.x;
      z = this.touchVec.y;
    }

    const len = Math.hypot(x, z);
    if (len > 1) {
      x /= len;
      z /= len;
    }
    return { x, z };
  }
}
