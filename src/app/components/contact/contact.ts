import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RevealDirective } from '../../directives/reveal';

@Component({ selector: 'app-contact', standalone: true, imports: [FormsModule, RevealDirective], templateUrl: './contact.html', styleUrl: './contact.scss' })
export class ContactComponent {
  form = { name: '', email: '', company: '', type: '', message: '' };
  submitted = false;
  submitting = false;

  onSubmit() {
    this.submitting = true;
    setTimeout(() => { this.submitting = false; this.submitted = true;
      setTimeout(() => this.submitted = false, 3500);
    }, 800);
  }
}
