export interface CartAddRequest {
    clienteId: number;
    articuloId: number;
    cantidad: number;
}


export interface ClienteArticuloDto {
    clienteId: number;
    articuloId: number;
    nombreArticulo: string;
    precio: number;
    fecha: string; // ISO

    cantidad: number;
    total: number;


}