import { Component, OnInit } from '@angular/core';

// 1. IMPORTAÇÃO DOS TIPOS DE DADOS (Modelos)
import { Editora } from '../editora'; 
import { Livro } from '../livro'; 

// 2. IMPORTAÇÃO DOS SERVIÇOS
import { ControleEditoraService } from '../controle-editora.service';
import { ControleLivrosService } from '../controle-livros.service';

@Component({
  selector: 'app-livro-lista',
  templateUrl: './livro-lista.component.html',
  styleUrls: ['./livro-lista.component.css']
})
export class LivrolistaComponent implements OnInit {

  public editoras: Editora[] = [];
  public livros: Livro[] = [];

  constructor(
    private servEditora: ControleEditoraService, 
    private servLivros: ControleLivrosService
  ) { }

  ngOnInit(): void {
    this.editoras = this.servEditora.getEditoras();
    this.livros = this.servLivros.obterLivros();
  }

  excluir = (codigo: number) => {
    this.servLivros.excluir(codigo);
    this.livros = this.servLivros.obterLivros();
  };

  obterNome = (cod: number) => {
    return this.servEditora.getNomeEditora(cod);
  };
}