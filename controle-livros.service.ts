import { Injectable } from '@angular/core';
import { Livro } from './livro';

@Injectable({
  providedIn: 'root'
})
export class ControleLivrosService {

  private livros: Array<Livro> = [
    {
      codigo: 1,
      codEditora: 1,
      titulo: 'Livro 1',
      resumo: 'Resumo 1',
      autores: ['Autor 1']
    },
    {
      codigo: 2,
      codEditora: 2,
      titulo: 'Livro 2',
      resumo: 'Resumo 2',
      autores: ['Autor A', 'Autor B']
    }
  ];

  obterLivros(): Array<Livro> {
    return this.livros;
  }

  incluir(livro: Livro): void {
    const maiorCodigo = Math.max(...this.livros.map(l => l.codigo));
    livro.codigo = maiorCodigo + 1;
    this.livros.push(livro);
  }

  excluir(codigo: number): void {
    const index = this.livros.findIndex(l => l.codigo === codigo);
    if (index >= 0) {
      this.livros.splice(index, 1);
    }
  }
}
