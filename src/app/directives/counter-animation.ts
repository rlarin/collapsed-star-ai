import { Directive, ElementRef, Input, OnInit, OnDestroy } from '@angular/core';

@Directive({ selector: '[appCounter]', standalone: true })
export class CounterAnimationDirective implements OnInit, OnDestroy {
  @Input() appCounter = 0;
  @Input() counterSuffix = '';
  private observer!: IntersectionObserver;
  private animated = false;

  constructor(private el: ElementRef) {}

  ngOnInit() {
    this.observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !this.animated) {
        this.animated = true;
        this.animate();
        this.observer.disconnect();
      }
    }, { threshold: 0.5 });
    this.observer.observe(this.el.nativeElement);
  }

  private animate() {
    const target = this.appCounter;
    const step = Math.max(1, target / 55);
    let current = 0;
    const interval = setInterval(() => {
      current = Math.min(current + step, target);
      this.el.nativeElement.textContent = Math.round(current) + this.counterSuffix;
      if (current >= target) clearInterval(interval);
    }, 18);
  }

  ngOnDestroy() { this.observer?.disconnect(); }
}
