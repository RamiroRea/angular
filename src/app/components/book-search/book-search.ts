import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Libro{
  id:number;
  titulo:string;
  autor:string;
  anio:number;
}

@Component({
  imports: [FormsModule],
  selector: 'app-book-search',
  styleUrl: './book-search.css',
  templateUrl: './book-search.html',
})
export class BookSearch {
  terminoBusqueda=signal('');
  libros = signal<Libro[]>([
    { id: 1, titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', anio: 1967 },
    { id: 2, titulo: 'El Quijote', autor: 'Miguel de Cervantes', anio: 1605 },
    { id: 3, titulo: 'La sombra del viento', autor: 'Carlos Ruiz Zafón', anio: 2001 },
    { id: 4, titulo: '1984', autor: 'George Orwell', anio: 1949 },
    { id: 5, titulo: 'Ficciones', autor: 'Jorge Luis Borges', anio: 1944 },
  ]);

  librosFiltrados = computed(() => {
    const termino=this.terminoBusqueda().toLowerCase().trim();

    if(!termino){
      return this.libros();
    }

    return this.libros().filter(libro=>
      libro.titulo.toLowerCase().includes(termino) ||
      libro.autor.toLowerCase().includes(termino)
    );
  });

}
