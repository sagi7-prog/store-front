import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { Article } from 'src/app/core/models/article.model';
import { ArticlesService } from 'src/app/core/services/articles.service';

@Component({
  selector: 'app-articles',
  templateUrl: './articles.component.html',
  styleUrls: ['./articles.component.css']
})
export class ArticlesComponent implements OnInit {

  articles: Article[] = [];
  displayedColumns: string[] = ['codigo', 'descripcion', 'precio', 'imagen', 'stock', 'actions'];
  form: FormGroup;
  editingArticle: Article | null = null;

  constructor(private articleService: ArticlesService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    private router: Router) { }

  ngOnInit(): void {
    this.loadArticles();
    this.form = this.fb.group({
      codigo: ['', Validators.required],
      descripcion: ['', Validators.required],
      precio: [0, [Validators.required, Validators.min(0)]],
      imagen: [''],
      stock: [0, [Validators.required, Validators.min(0)]]
    });
  }

  loadArticles() {
    this.articleService.getAll().subscribe(data => this.articles = data);
  }

  openForm(article?: Article) {
    this.editingArticle = article || null;
    if (article) {
      this.form.patchValue(article);
    } else {
      this.form.reset();
    }
  }

  save() {
    if (this.form.invalid) return;

    const data = this.form.value;

    if (this.editingArticle) {
      const updatedArticle = { ...this.editingArticle, ...data };
      this.articleService.update(updatedArticle).subscribe(() => {
        this.snackBar.open('Artículo actualizado', 'Cerrar', { duration: 2000 });
        this.loadArticles();
      });
    } else {
      this.articleService.create(data).subscribe(() => {
        this.snackBar.open('Artículo creado', 'Cerrar', { duration: 2000 });
        this.loadArticles();
      });
    }

    this.form.reset();
    this.editingArticle = null;
  }

  deleteArticle(id: number) {
    if (!confirm('¿Seguro que quieres eliminar este artículo?')) return;
    this.articleService.delete(id).subscribe(() => {
      this.snackBar.open('Artículo eliminado', 'Cerrar', { duration: 2000 });
      this.loadArticles();
    });
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }

}
