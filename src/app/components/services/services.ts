import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { DataService } from '../../services/data';
import { RevealDirective } from '../../directives/reveal';

@Component({ selector: 'app-services', standalone: true, imports: [NgFor, RevealDirective], templateUrl: './services.html', styleUrl: './services.scss' })
export class ServicesComponent implements OnInit {
  services: any[] = [];
  constructor(private data: DataService) {}
  ngOnInit() { this.services = this.data.getServices(); }
}
