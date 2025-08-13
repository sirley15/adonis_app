// import type { HttpContext } from '@adonisjs/core/http'
import { DetalleService } from "#services/detalle_service";

const detalleService = new DetalleService ();

export default class DetallesController {
    async crearDetalle ({request,response}){
        try {
            const datos = request.body()
            const nuevo = await detalleService.crear(datos)
            return response.json({msj : "Detalle creado"})
        } catch (error){
            return response.json({error:error.message})
        }
    }
}

