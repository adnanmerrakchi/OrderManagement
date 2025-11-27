import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ArticleControllerService } from '@generated/ordermanagement/api/articleController.service';
import { ArticleDTO, PageArticleDTO } from '@generated/ordermanagement/model/models';
import {TranslatePipe} from "@ngx-translate/core";
import { MatTableModule } from "@angular/material/table";
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatGridListModule } from '@angular/material/grid-list';

import {AuthService} from "../../auth.service";
import { NewArticleDialogComponent } from "./new-article-dialog/new-article-dialog.component";

@Component({
  selector: 'app-articles-list',
  standalone: true,
  imports: [  CommonModule,
              RouterLink,
              TranslatePipe,
              MatTableModule,
              MatButtonModule,
              MatIconModule,
              MatGridListModule],
  templateUrl: './articles-list.component.html',
  styleUrl: './articles-list.component.scss'
})
export class ArticlesListComponent implements OnInit {
  articles: ArticleDTO[] = [];
  loading = true;
  error: string | undefined;
  tableColumns: string[] = ['id', 'name', 'articleNumber', 'type'];
  private readonly authService = inject(AuthService);

  constructor(private api: ArticleControllerService,
              private dialog: MatDialog) {}
  ngOnInit(): void {
    this.fetchArticles();
  }

  fetchArticles(): void {
    this.api.listArticles({ page: 0, size: 50 }).subscribe({
      next: (page: PageArticleDTO) => {
        this.articles = page.content ?? [];
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load articles';
        this.loading = false;
      }
    });
  }

  openNewArticleModal(): void{
    const dialogRef = this.dialog.open(NewArticleDialogComponent, {width: '520px'});

    dialogRef.afterClosed().subscribe(result => {
      if (result && result.created) {
        this.fetchArticles();
      }
    });
  }

  canAdd() {
    return this.authService.isAdmin();
  }

}
