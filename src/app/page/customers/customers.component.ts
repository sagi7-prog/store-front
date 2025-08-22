import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { Customer } from 'src/app/core/models/customer.model';
import { AuthService } from 'src/app/core/services/auth.service';
import { CustomersService } from 'src/app/core/services/customers.service';

@Component({
  selector: 'app-customers',
  templateUrl: './customers.component.html',
  styleUrls: ['./customers.component.css']
})
export class CustomersComponent implements OnInit {

  customers: Customer[] = [];
  displayedColumns: string[] = ['nombre', 'apellidos', 'direccion', 'email', 'passwordHash', 'actions'];
  form: FormGroup;
  editingCustomer: Customer | null = null;
  loggedClienteId: number | null = null;

  constructor(private customerService: CustomersService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    private router: Router,
    private authService: AuthService) { }

  ngOnInit(): void {
    this.loadCustomers();
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      apellidos: ['', Validators.required],
      direccion: [''],
      email: ['', [Validators.required, Validators.email]],
      passwordHash: ['', Validators.required]
    });
    this.loggedClienteId = this.authService.getClienteId();
  }

  loadCustomers() {
    this.customerService.getAll().subscribe(data => this.customers = data);
  }

  openForm(customer?: Customer) {
    this.editingCustomer = customer || null;
    if (customer) {
      this.form.patchValue(customer);
    } else {
      this.form.reset();
    }
  }

  save() {
    if (this.form.invalid) return;

    const data = this.form.value;

    if (this.editingCustomer) {
      const updatedCustomer = { ...this.editingCustomer, ...data };
      this.customerService.update(updatedCustomer).subscribe(() => {
        this.snackBar.open('Cliente actualizado', 'Cerrar', { duration: 2000 });
        this.loadCustomers();
      });
    } else {
      this.customerService.create(data).subscribe(() => {
        this.snackBar.open('Cliente creado', 'Cerrar', { duration: 2000 });
        this.loadCustomers();
      });
    }

    this.form.reset();
    this.editingCustomer = null;
  }

  deleteCustomer(id: number) {
    if (!confirm('¿Seguro que quieres eliminar este cliente?')) return;
    this.customerService.delete(id).subscribe(() => {
      this.snackBar.open('Cliente eliminado', 'Cerrar', { duration: 2000 });
      this.loadCustomers();
    });
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }

}
