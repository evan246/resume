import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="skills" class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-4xl font-bold text-black mb-4">My <span class="text-accent">Skills</span></h2>
          <div class="w-20 h-1 bg-accent mx-auto mb-4"></div>
          <p class="text-gray-600 text-lg">Technologies I work with</p>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          <div *ngFor="let skill of skills"
               class="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex flex-col items-center justify-center group">
            <div class="text-5xl mb-3 group-hover:scale-110 transition-transform duration-300">
              {{skill.icon}}
            </div>
            <p class="text-sm font-semibold text-gray-800 text-center">{{skill.name}}</p>
          </div>
        </div>
      </div>
    </section>
  `
})
export class SkillsComponent {
  skills = [
    { name: 'Angular', icon: '🅰️' },
    { name: 'TypeScript', icon: '📘' },
    { name: 'React', icon: '⚛️' },
    { name: 'HTML', icon: '🌐' },
    { name: 'CSS', icon: '🎨' },
    { name: 'TailwindCSS', icon: '💨' },
    { name: 'Bootstrap', icon: '🅱️' },
    { name: 'NGRX', icon: '🔄' },
    { name: 'Ant Design', icon: '🐜' },
    { name: 'Git & GitHub', icon: '📦' },
    { name: 'REST APIs', icon: '🔌' },
    { name: 'Responsive Design', icon: '📱' }
  ];
}
