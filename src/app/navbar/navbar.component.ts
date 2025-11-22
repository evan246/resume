import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <a href="#home" class="text-2xl font-bold text-accent">EC</a>

          <button
            (click)="toggleMenu()"
            class="md:hidden text-black focus:outline-none"
            aria-label="Toggle menu">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path *ngIf="!isMenuOpen" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              <path *ngIf="isMenuOpen" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>

          <div class="hidden md:flex space-x-8">
            <a *ngFor="let item of menuItems"
               [href]="'#' + item.id"
               class="text-black hover:text-accent transition-colors duration-300 font-medium">
              {{item.label}}
            </a>
          </div>
        </div>

        <div *ngIf="isMenuOpen" class="md:hidden pb-4">
          <div class="flex flex-col space-y-3">
            <a *ngFor="let item of menuItems"
               [href]="'#' + item.id"
               (click)="toggleMenu()"
               class="text-black hover:text-accent transition-colors duration-300 font-medium">
              {{item.label}}
            </a>
          </div>
        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  isMenuOpen = false;

  menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ];

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
}
