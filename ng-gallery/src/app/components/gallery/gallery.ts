import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PhotoCardComponent } from '../photo-card/photo-card';

type Photo = { src: string; alt: string; };

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, PhotoCardComponent],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css'
})
export class GalleryComponent {
photos: Photo[] = [
  { src: 'img/leon.jpg', alt: 'León' },
  { src: 'img/tigre.jpg', alt: 'Tigre' },
  { src: 'img/elefante.jpg', alt: 'Elefante' },
  { src: 'img/jirafa.jpg', alt: 'Jirafa' },
  { src: 'img/lobo.jpg', alt: 'Lobo' },
  { src: 'img/aguila.jpg', alt: 'Águila' },
  { src: 'img/panda.jpg', alt: 'Panda' },
  { src: 'img/gato.jpg', alt: 'Gato' },
];

  selected: Photo | null = null;
  open(p: Photo) { this.selected = p; }
  close() { this.selected = null; }
}

