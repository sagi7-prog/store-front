import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { CartAddRequest, ClienteArticuloDto } from 'src/app/core/models/cart.model';
import { AuthService } from 'src/app/core/services/auth.service';
import { CartService } from 'src/app/core/services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {

  form!: FormGroup;
  compras: ClienteArticuloDto[] = [];
  clienteId!: number;


  displayedColumns: string[] = ['articuloId', 'nombreArticulo', 'precio', 'fecha'];

  constructor(private fb: FormBuilder,
    private cartService: CartService,
    private router: Router,
    private snackBar: MatSnackBar,
    private authService: AuthService
  ) { }

  ngOnInit(): void {

    this.clienteId = this.authService.getClienteId() || 1;

    this.form = this.fb.group({
      articuloId: ['', Validators.required],
      cantidad: [{ value: 1, disabled: true }]
    });

    this.loadCompras();
  }

  loadCompras(): void {
    this.cartService.getCompras(this.clienteId).subscribe({
      next: (data) => this.compras = data,
      error: (err) => console.error('Error cargando compras', err)
    });
  }

  addToCart(): void {
    if (this.form.invalid) return;

    const dto: CartAddRequest = {
      clienteId: this.clienteId,
      articuloId: this.form.value.articuloId,
      cantidad: this.form.value.cantidad
    };

    this.cartService.add(dto).subscribe({
      next: (data) => {
        this.loadCompras();
        this.form.reset({ cantidad: 1 });
        this.snackBar.open('Artículo agregado al carrito', 'Cerrar', { duration: 2000 });
      },
      error: (err) => {
        const message = err.error?.message || 'Error agregando al carrito';
        this.snackBar.open(message, 'Cerrar', { duration: 3000 });
      }
    });
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }

}
