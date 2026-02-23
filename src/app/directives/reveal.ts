import { Directive, ElementRef, OnInit, OnDestroy, Input } from '@angular/core';

@Directive({ selector: '[appReveal]', standalone: true })
export class RevealDirective implements OnInit, OnDestroy {
  @Input() revealDelay = 0;
  private observer!: IntersectionObserver;

  constructor(private el: ElementRef) {}

  ngOnInit() {
    const el = this.el.nativeElement as HTMLElement;
    el.classList.add('reveal');
    if (this.revealDelay === 1) el.classList.add('delay-1');
    if (this.revealDelay === 2) el.classList.add('delay-2');
    if (this.revealDelay === 3) el.classList.add('delay-3');

    this.observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          el.classList.add('visible');
          this.observer.unobserve(el);
        }
      });
    }, { threshold: 0.08 });

    this.observer.observe(el);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
