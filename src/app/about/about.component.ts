import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="about" class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-4xl font-bold text-black mb-4">About <span class="text-accent">Me</span></h2>
          <div class="w-20 h-1 bg-accent mx-auto"></div>
        </div>

        <div class="grid md:grid-cols-2 gap-12 items-center">
         <!-- <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"> -->
      <div class="flex justify-center">
        <img
          src="assets/officepicture.jpg"
          alt="Anetoh at work"
          class="w-full max-w-md rounded-2xl shadow-2xl object-cover"
        >
      </div>

          <div class="space-y-6">
            <h3 class="text-3xl font-bold text-black">From Economics to Code</h3>

            <p class="text-gray-700 leading-relaxed text-lg">
              I studied Economics at the <span class="font-semibold">University of Port Harcourt</span>,
              but discovered my passion for building digital experiences during my journey.
              This unique background gives me a distinctive perspective on problem-solving and user-centric design.
            </p>

            <p class="text-gray-700 leading-relaxed text-lg">
              I am a skilled Frontend Developer with <span class="font-semibold text-accent">3+ years of experience</span>
              delivering high-quality, scalable, and user-friendly applications. I specialize in Angular 16-20,
              TypeScript, React, TailwindCSS, NGRX, Bootstrap, HTML, CSS, and Ant Design.
            </p>

            <p class="text-gray-700 leading-relaxed text-lg">
              I have worked with <span class="font-semibold">reputable organisations both locally and internationally</span>,
              am active on Upwork, and open to short and long-term contracts.
            </p>

            <div class="pt-4">
              <a href="#contact"
                 class="inline-block bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl">
                Let's Work Together
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class AboutComponent {}
