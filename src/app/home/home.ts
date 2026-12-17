import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IgxButtonDirective } from '@infragistics/igniteui-angular/directives';
import { IgxSnackbarComponent } from '@infragistics/igniteui-angular/snackbar';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxSnackbarComponent, IgxButtonDirective],
})
export class Home {}
