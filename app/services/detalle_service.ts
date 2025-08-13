import Detalle from "#models/detalle";

export class DetalleService {
  async crear (datos:any){
    return await Detalle.create(datos)
  }
}

