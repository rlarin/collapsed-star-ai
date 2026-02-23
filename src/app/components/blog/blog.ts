import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { DataService } from '../../services/data';
import { RevealDirective } from '../../directives/reveal';

@Component({ selector: 'app-blog', standalone: true, imports: [NgFor, RevealDirective], templateUrl: './blog.html', styleUrl: './blog.scss' })
export class BlogComponent implements OnInit {
  posts: any[] = [];
  constructor(private data: DataService) {}
  ngOnInit() { this.posts = this.data.getBlogPosts(); }
}
