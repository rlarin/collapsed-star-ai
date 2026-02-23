import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { DataService } from '../../services/data';
import { RevealDirective } from '../../directives/reveal';

@Component({ selector: 'app-about', standalone: true, imports: [NgFor, RevealDirective], templateUrl: './about.html', styleUrl: './about.scss' })
export class AboutComponent implements OnInit {
  expertise: string[] = [];
  constructor(private data: DataService) {}
  ngOnInit() { this.expertise = this.data.getExpertise(); }
}
