import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Photo { src: string; alt: string; }

@Component({
  selector: 'app-photo-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './photo-card.html',
  styleUrl: './photo-card.css'
})
export class PhotoCardComponent {
  @Input() photo!: Photo;
  @Output() view = new EventEmitter<Photo>();
}


