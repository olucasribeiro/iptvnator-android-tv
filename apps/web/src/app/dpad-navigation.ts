import { Injectable, ElementRef, Injector, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DPadNavigationService {
  private readonly focusableSelectors = [
    'button',
    'a',
    'input',
    'select',
    'textarea',
    '[role="button"]',
    '[tabindex]:not([tabindex="-1"])',
    '.mat-mdc-list-item',
    '.mat-mdc-button',
    '.mat-mdc-icon-button',
    '.channel-item',
  ].join(', ');

  private lastFocused: HTMLElement | null = null;
  private readonly elements: HTMLElement[] = [];
  private readonly nativeElement: HTMLElement;

  constructor(injector: Injector) {
    this.nativeElement = injector.get(ElementRef).nativeElement;
    this.initialize();
  }

  private initialize(): void {
    document.addEventListener('keydown', (event: KeyboardEvent) => this.handleKeydown(event));
    this.refreshFocusableElements();
  }

  private refreshFocusableElements(): void {
    this.elements.length = 0;
    const all = this.nativeElement.querySelectorAll(this.focusableSelectors) as NodeListOf<HTMLElement>;
    for (const el of all) {
      if (el.offsetParent !== null && !el.hasAttribute('disabled')) {
        this.elements.push(el);
      }
    }
    // Sort elements by their position (top-to-bottom, left-to-right)
    this.elements.sort((a, b) => {
      const aRect = a.getBoundingClientRect();
      const bRect = b.getBoundingClientRect();
      if (aRect.top !== bRect.top) return aRect.top - bRect.top;
      return aRect.left - bRect.left;
    });
  }

  private getNextElement(direction: 'up' | 'down' | 'left' | 'right', current: HTMLElement): HTMLElement | null {
    if (this.elements.length === 0) return null;

    const currentRect = current.getBoundingClientRect();
    const currentCenterX = currentRect.left + currentRect.width / 2;
    const currentCenterY = currentRect.top + currentRect.height / 2;

    let candidates: HTMLElement[] = [];

    for (const el of this.elements) {
      if (el === current || el === current?.parentElement) continue;

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      let matches = false;

      switch (direction) {
        case 'up':
          matches = centerY < currentCenterY;
          break;
        case 'down':
          matches = centerY > currentCenterY;
          break;
        case 'left':
          matches = centerX < currentCenterX;
          break;
        case 'right':
          matches = centerX > currentCenterX;
          break;
      }

      if (matches) {
        candidates.push(el);
      }
    }

    if (candidates.length === 0) return null;

    // Select the closest candidate based on direction
    // For horizontal movements, weight vertical alignment; for vertical, weight horizontal alignment
    candidates.sort((a, b) => {
      const rectA = a.getBoundingClientRect();
      const rectB = b.getBoundingClientRect();

      let priorityA = 0, priorityB = 0;

      if (direction === 'left' || direction === 'right') {
        // Weight: horizontal distance first, then vertical alignment
        const distA = Math.abs(rectA.left - (direction === 'left' ? Infinity : 0));
        const distB = Math.abs(rectB.left - (direction === 'right' ? Infinity : 0));
        priorityA = rectA.left - currentCenterX;
        priorityB = rectB.left - currentCenterX;
        // Then vertical alignment as tiebreaker
        const dyA = Math.abs(rectA.top + rectA.height / 2 - (currentCenterY));
        const dyB = Math.abs(rectB.top + rectB.height / 2 - (currentCenterY));
        priorityA += dyA * 0.1;
        priorityB += dyB * 0.1;
      } else {
        // Vertical movements: vertical distance first, then horizontal alignment
        const distA = Math.abs(rectA.top - (direction === 'up' ? Infinity : 0));
        const distB = Math.abs(rectB.top - (direction === 'down' ? Infinity : 0));
        priorityA = rectA.top - currentCenterY;
        priorityB = rectB.top - currentCenterY;
        // Then horizontal alignment as tiebreaker
        const dxA = Math.abs(rectA.left + rectA.width / 2 - currentCenterX);
        const dxB = Math.abs(rectB.left + rectB.width / 2 - currentCenterX);
        priorityA += dxA * 0.1;
        priorityB += dxB * 0.1;
      }

      return priorityA - priorityB;
    });

    return candidates[0] || null;
  }

  private handleKeydown(event: KeyboardEvent): void {
    const target = event.target as HTMLElement;

    // Ignore direction keys when focused on input/textarea/select
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT') {
        return; // Allow natural input behavior
      }
    }

    // Handle direction keys
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown' || event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      this.navigate(event.key as 'up' | 'down' | 'left' | 'right');
      return;
    }

    // Handle Enter/NumpadEnter
    if (event.key === 'Enter' || event.key === 'NumpadEnter') {
      event.preventDefault();
      const activeEl = document.activeElement as HTMLElement;
      if (activeEl.tagName !== 'INPUT' && activeEl.tagName !== 'TEXTAREA') {
        activeEl.click();
      }
    }
  }

  private navigate(direction: 'up' | 'down' | 'left' | 'right'): void {
    const current = document.activeElement as HTMLElement | null;
    let next: HTMLElement | null = null;

    // If current is not in our focusable list, start from the first element
    if (current && this.elements.includes(current)) {
      next = this.getNextElement(direction, current);
    } else {
      // Find the first focusable element as starting point
      const startEl = this.elements.find(el => !this.lastFocused || !this.elements.includes(el) || el === this.lastFocused);
      if (startEl) {
        next = this.getNextElement(direction, startEl);
      }
    }

    if (next) {
      next.focus({ preventScroll: false });
      next.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      this.lastFocused = next;
    }
  }
}
