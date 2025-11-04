import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('newForm');
  name = '';
  password = '';
  gender: 'female' | 'male' = 'female';
  submitted: { name: string; password: string; gender: string } | null = null;

  submit() {
    this.submitted = {
      name: this.name,
      password: this.password,
      gender: this.gender
    };
    console.log('Form submitted', this.submitted);
  }

  clear(f?: NgForm) {
    this.name = '';
    this.password = '';
    this.gender = 'female';
    this.submitted = null;
    // reset form state if available
    f?.resetForm({ gender: 'female' });
  }
}
