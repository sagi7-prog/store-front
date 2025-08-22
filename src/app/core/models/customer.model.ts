export interface Customer {
    clienteId: number;
    nombre: string;
    apellidos: string;
    direccion?: string;
    email: string;
    passwordHash: string;
}