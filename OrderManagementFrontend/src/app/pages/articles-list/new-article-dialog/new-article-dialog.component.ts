import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { TranslatePipe } from '@ngx-translate/core';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { ArticleControllerService, ArticleDTO, ArticleCreateDTO} from "@generated/ordermanagement";
import { ArticleFormFieldsComponent } from '@app/components/article-form-fields/article-form-fields.component';

export interface EditArticleDialogData {
  id: number;
  article: ArticleDTO;
}

@Component({
  selector: 'app-new-article-dialog',
  imports: [  TranslatePipe,
              ReactiveFormsModule,
              ArticleFormFieldsComponent,
              MatProgressSpinnerModule,
              MatInputModule,
              MatSelectModule,
              MatButtonModule,
              MatDialogModule],
  standalone: true,
  templateUrl: './new-article-dialog.component.html',
  styleUrl: './new-article-dialog.component.scss'
})
export class NewArticleDialogComponent {

  form: FormGroup;
  saving = false;
  types = ['PHYSICAL_PRODUCT', 'DIGITAL_PRODUCT'];
  error: string | undefined;

  constructor(private fb: FormBuilder,
              private articleService: ArticleControllerService,
              private ref: MatDialogRef<NewArticleDialogComponent>,
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required]],
      articleNumber: ['', [Validators.required]],
      type: ['PHYSICAL_PRODUCT', [Validators.required]]
    });
  }

  submit(): void {
    if (this.form.invalid || this.saving) return;
    const articleCreate: ArticleCreateDTO = this.parse();
    this.articleService.createArticle({ articleCreateDTO: articleCreate }).subscribe({
      next: (createdArticle: ArticleDTO) => {
        this.saving = false;
        this.ref.close({ created: true, article: createdArticle });
      },
      error: () => {
        this.saving = false;
        this.error = 'Failed to create article';
      }
    });
    this.saving = true;
  }

  cancel(): void {
    if (this.saving) return;
    this.ref.close();
  }

  parse(): ArticleCreateDTO {
        const create: ArticleCreateDTO = {
          name: this.form.value.name,
          articleNumber: this.form.value.articleNumber,
          type: this.form.value.type
        };
    return create;
  }

}
