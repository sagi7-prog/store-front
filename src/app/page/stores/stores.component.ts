import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { Store } from 'src/app/core/models/store.model';
import { StoresService } from 'src/app/core/services/stores.service';

@Component({
  selector: 'app-stores',
  templateUrl: './stores.component.html',
  styleUrls: ['./stores.component.css']
})
export class StoresComponent implements OnInit {

  stores: Store[] = [];
  displayedColumns: string[] = ['sucursal', 'direccion', 'actions'];
  form: FormGroup;
  editingStore: Store | null = null;

  constructor(private storeService: StoresService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private router: Router) { }

  ngOnInit(): void {
    this.loadStores();
    this.form = this.fb.group({
      sucursal: ['', Validators.required],
      direccion: ['', Validators.required]
    });
  }

  loadStores() {
    this.storeService.getAll().subscribe(data => this.stores = data);
  }

  openForm(store?: Store) {
    this.editingStore = store || null;
    if (store) {
      this.form.patchValue(store);
    } else {
      this.form.reset();
    }
  }

  save() {
    if (this.form.invalid) return;

    const data = this.form.value;

    if (this.editingStore) {
      const updatedStore = { ...this.editingStore, ...data };
      this.storeService.update(updatedStore).subscribe(() => {
        this.snackBar.open('Tienda actualizada', 'Cerrar', { duration: 2000 });
        this.loadStores();
      });
    } else {
      this.storeService.create(data).subscribe(() => {
        this.snackBar.open('Tienda creada', 'Cerrar', { duration: 2000 });
        this.loadStores();
      });
    }
    this.form.reset();
    this.editingStore = null;
  }

  deleteStore(id: number) {
    if (!confirm('¿Seguro que quieres eliminar esta tienda?')) return;
    this.storeService.delete(id).subscribe(() => {
      this.snackBar.open('Tienda eliminada', 'Cerrar', { duration: 2000 });
      this.loadStores();
    });
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }


}
