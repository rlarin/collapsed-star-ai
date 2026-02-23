import { Component, OnInit, OnDestroy, HostListener, ElementRef } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavComponent } from './components/nav/nav';
import { HeroComponent } from './components/hero/hero';
import { AboutComponent } from './components/about/about';
import { ServicesComponent } from './components/services/services';
import { ResearchComponent } from './components/research/research';
import { CasesComponent } from './components/cases/cases';
import { BlogComponent } from './components/blog/blog';
import { ContactComponent } from './components/contact/contact';
import { FooterComponent } from './components/footer/footer';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet, NgClass,
    NavComponent, HeroComponent, AboutComponent, ServicesComponent,
    ResearchComponent, CasesComponent, BlogComponent, ContactComponent, FooterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit, OnDestroy {
  cursorX = 0; cursorY = 0;
  crossX = 0;  crossY = 0;
  cursorExpand = false;
  private animFrame!: number;
  private canvas!: HTMLCanvasElement;
  private ctx!: CanvasRenderingContext2D;
  private stars: StarParticle[] = [];
  private mouseX = 0; private mouseY = 0;

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(e: MouseEvent) {
    this.cursorX = e.clientX;
    this.cursorY = e.clientY;
    this.mouseX = e.clientX;
    this.mouseY = e.clientY;
  }

  ngOnInit() {
    this.initCanvas();
    this.animateCross();
    this.setupCursorHovers();
  }

  private animateCross() {
    const loop = () => {
      this.crossX += (this.cursorX - this.crossX) * 0.1;
      this.crossY += (this.cursorY - this.crossY) * 0.1;
      this.animFrame = requestAnimationFrame(loop);
    };
    loop();
  }

  private setupCursorHovers() {
    const selectors = 'a, button, .service-card, .case-row, .blog-item, tr';
    document.addEventListener('mouseover', (e) => {
      if ((e.target as HTMLElement).closest(selectors)) {
        this.cursorExpand = true;
      }
    });
    document.addEventListener('mouseout', (e) => {
      if ((e.target as HTMLElement).closest(selectors)) {
        this.cursorExpand = false;
      }
    });
  }

  private initCanvas() {
    this.canvas = document.createElement('canvas');
    this.canvas.id = 'star-canvas';
    this.canvas.style.cssText = 'position:fixed;inset:0;z-index:0;pointer-events:none;';
    document.body.prepend(this.canvas);
    this.ctx = this.canvas.getContext('2d')!;
    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());
    this.stars = Array.from({ length: 240 }, () => new StarParticle(this.canvas.width, this.canvas.height));
    this.renderCanvas();
  }

  private resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  private renderCanvas() {
    const ctx = this.ctx;
    const W = this.canvas.width, H = this.canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Nebula
    const g1 = ctx.createRadialGradient(W*.15, H*.6, 0, W*.15, H*.6, W*.4);
    g1.addColorStop(0, 'rgba(240,165,0,0.025)'); g1.addColorStop(1, 'transparent');
    ctx.fillStyle = g1; ctx.fillRect(0, 0, W, H);

    // Stars
    this.stars.forEach(s => { s.update(W, H); s.draw(ctx); });

    // Central star
    const cx = W * 0.82, cy = H * 0.22;
    [180,100,60,30,12].forEach((r, i) => {
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(240,165,0,${[0.012,0.03,0.06,0.1,0.25][i]})`; ctx.fill();
    });
    ctx.beginPath(); ctx.arc(cx, cy, 3, 0, Math.PI*2);
    ctx.fillStyle = '#f0a500'; ctx.fill();

    const t = Date.now() * 0.0005;
    ctx.strokeStyle = 'rgba(240,165,0,0.12)'; ctx.lineWidth = 0.5;
    [-1,1].forEach(d => {
      ctx.beginPath(); ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(t)*200*d, cy + Math.sin(t)*200*d); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(t+Math.PI/2)*150*d, cy + Math.sin(t+Math.PI/2)*150*d); ctx.stroke();
    });

    requestAnimationFrame(() => this.renderCanvas());
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.animFrame);
    this.canvas?.remove();
  }
}

class StarParticle {
  x = 0; y = 0; size = 0; speed = 0; opacity = 0; twinkle = 0; twinkleSpeed = 0; gold = false;
  constructor(W: number, H: number) { this.init(W, H); }
  init(W: number, H: number) {
    this.x = Math.random()*W; this.y = Math.random()*H;
    this.size = Math.random()*1.4+0.2; this.speed = Math.random()*0.15+0.03;
    this.opacity = Math.random()*0.5+0.1; this.twinkle = Math.random()*Math.PI*2;
    this.twinkleSpeed = (Math.random()-0.5)*0.02; this.gold = Math.random() < 0.04;
  }
  update(W: number, H: number) {
    this.y -= this.speed; this.twinkle += this.twinkleSpeed;
    if (this.y < -2) { this.y = H+2; this.x = Math.random()*W; }
  }
  draw(ctx: CanvasRenderingContext2D) {
    const op = this.opacity * (0.6 + 0.4*Math.sin(this.twinkle));
    const color = this.gold ? `rgba(240,165,0,${op})` : `rgba(245,240,232,${op})`;
    ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
    ctx.fillStyle = color; ctx.fill();
    if (this.gold) {
      ctx.beginPath(); ctx.arc(this.x, this.y, this.size*4, 0, Math.PI*2);
      ctx.fillStyle = `rgba(240,165,0,${op*0.06})`; ctx.fill();
    }
  }
}
