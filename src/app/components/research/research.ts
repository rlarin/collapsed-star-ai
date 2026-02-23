import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { DataService } from '../../services/data';
import { RevealDirective } from '../../directives/reveal';

@Component({ selector: 'app-research', standalone: true, imports: [NgFor, RevealDirective], templateUrl: './research.html', styleUrl: './research.scss' })
export class ResearchComponent implements OnInit {
  papers: any[] = [];
  constructor(private data: DataService) {}
  ngOnInit() { this.papers = this.data.getResearch(); }
}
