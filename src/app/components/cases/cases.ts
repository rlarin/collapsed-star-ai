import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { DataService } from '../../services/data';
import { RevealDirective } from '../../directives/reveal';
import { CounterAnimationDirective } from '../../directives/counter-animation';

@Component({ selector: 'app-cases', standalone: true, imports: [NgFor, RevealDirective, CounterAnimationDirective], templateUrl: './cases.html', styleUrl: './cases.scss' })
export class CasesComponent implements OnInit {
  cases: any[] = [];
  constructor(private data: DataService) {}
  ngOnInit() { this.cases = this.data.getCases(); }
}
