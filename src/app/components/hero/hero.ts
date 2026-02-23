import { Component, OnInit, HostListener } from '@angular/core';
import { NgFor } from '@angular/common';
import { DataService } from '../../services/data';
import { CounterAnimationDirective } from '../../directives/counter-animation';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [NgFor, CounterAnimationDirective],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class HeroComponent implements OnInit {
  stats: any[] = [];
  watermarkOffset = 0;
  starOffset = 0;
  constructor(private data: DataService) {}
  ngOnInit() { this.stats = this.data.getStats(); }
  @HostListener('window:scroll')
  onScroll() {
    const y = window.scrollY;
    this.watermarkOffset = y * 0.08;
    this.starOffset = y * 0.12;
  }
}
