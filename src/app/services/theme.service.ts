import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject, Observable } from 'rxjs';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly THEME_KEY = 'gym-app-theme';
  private themeSubject = new BehaviorSubject<Theme>('dark');
  
  public theme$: Observable<Theme> = this.themeSubject.asObservable();

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.initializeTheme();
  }

  private initializeTheme(): void {
    if (isPlatformBrowser(this.platformId)) {
      const savedTheme = localStorage.getItem(this.THEME_KEY) as Theme;
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      
      const theme = savedTheme || (prefersDark ? 'dark' : 'light');
      this.setTheme(theme);
      
      // Escuta mudanças na preferência do sistema
      window.matchMedia('(prefers-color-scheme: dark)')
        .addEventListener('change', (e) => {
          if (!localStorage.getItem(this.THEME_KEY)) {
            this.setTheme(e.matches ? 'dark' : 'light');
          }
        });
    }
  }

  setTheme(theme: Theme): void {
    this.themeSubject.next(theme);
    
    if (isPlatformBrowser(this.platformId)) {
      const body = document.body;
      
      if (theme === 'light') {
        body.setAttribute('data-theme', 'light');
      } else {
        body.removeAttribute('data-theme');
      }
      
      localStorage.setItem(this.THEME_KEY, theme);
    }
  }

  toggleTheme(): void {
    const currentTheme = this.themeSubject.value;
    const newTheme: Theme = currentTheme === 'dark' ? 'light' : 'dark';
    this.setTheme(newTheme);
  }

  getCurrentTheme(): Theme {
    return this.themeSubject.value;
  }

  isDarkTheme(): boolean {
    return this.getCurrentTheme() === 'dark';
  }

  isLightTheme(): boolean {
    return this.getCurrentTheme() === 'light';
  }

  getThemeIcon(): string {
    // Return SVG paths served from public/ (root)
    return this.isDarkTheme() ? '/icons/sun.svg' : '/icons/moon.svg';
  }

  getThemeLabel(): string {
    return this.isDarkTheme() ? 'Ativar tema claro' : 'Ativar tema escuro';
  }
}