// import type { HttpContext } from '@adonisjs/core/http'
import { PedidoService } from "#services/pedido_service";

const pedidoService = new PedidoService ();

export default class PedidosController {
    async crearPedido ({request,response}){
        try {
            const datos = request.body()
            const nuevo = await pedidoService.crear(datos)
            return response.json({msj : "Pedido Realizado"})
        } catch (error){
            return response.json({error:error.message})
        }
    }
    async mostrarPedidoDetalle ({params,request,response}){
        const {id} = params
        const res = await pedidoService.mostrarPedidoDetalle(id)
        response.json({res})
    }
      async mostrarDetalleEspecifico({ response,request }) {
    const resultado = await pedidoService.mostrarDetalleEspecifico()
    response.json({ resultado})
  }
  async mostrarDetalleCamposEspecifico({ params, response }) {
    const { id } = params
    const resultado = await pedidoService.mostrarDetalleCamposEspecifico(id)
    return response.json({ resultado })
  }
  async mostrarPedidoDesdeDetalle({ params, response }) {
    const { id } = params
    const resultado = await pedidoService.mostrarPedidoDesdeDetalle(id)
    return response.json({ resultado })
  }
   async todoPedido({ request, response }) {
  const resultado = await pedidoService.todoPedido()
  return response.json(resultado);
}

  async traernombrecliente({ response }) {
      const resultado = await pedidoService.traernombrecliente()
      return response.json(resultado)
  }
  async traernombreclienteDetalle({ response }) {
      const resultado = await pedidoService.traernombreclienteDeatlle()
      return response.json(resultado)
  }
  async traerIds({ params, response }) {
      const { idPedido, idDetalle } = params
      const resultado = await pedidoService.traerIds(idPedido, idDetalle)
      return response.json(resultado)
  }
}

