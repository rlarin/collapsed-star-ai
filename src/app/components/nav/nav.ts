import { Component, OnInit, HostListener } from '@angular/core';
import { NgClass, NgFor } from '@angular/common';
import { DataService } from '../../services/data';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [NgFor],
  templateUrl: './nav.html',
  styleUrl: './nav.scss'
})
export class NavComponent implements OnInit {
  scrolled = false;
  links: any[] = [];
  constructor(private data: DataService) {}
  ngOnInit() { this.links = this.data.getNavLinks(); }
  @HostListener('window:scroll')
  onScroll() { this.scrolled = window.scrollY > 60; }
}
