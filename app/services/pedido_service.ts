import Detalle from "#models/detalle";
import Pedido from "../models/pedido.js";

export class PedidoService {
  async crear (datos:any){
    return await Pedido.create(datos)
  }
  async mostrarPedidoDetalle(id:number) {
    const list =await Pedido.query()
    .where('idPedido',id)
    .preload('detalles') // el preload trae dotos los campos con el select trae campos en especifico
    return list
  }
  async mostrarDetalleEspecifico () {
    const resultado = await Pedido.query()
    .select ('idPedido','id_cliente','nombre_cliente','fecha_pedido')
    .preload ('detalles',(detallequery) => {
      detallequery.select('idDetalle','idProducto','nomPedido')
    })
    return resultado;
  }
  async mostrarDetalleCamposEspecifico (id){
    const resultado = await Pedido.query()
    .select ('idPedido','nombre_cliente','fecha_pedido')
    .where ('idPedido',id)
    .preload ('detalles', (dquery) => {
      dquery.select('nomPedido')
    })
    return resultado;
  }
  async mostrarPedidoDesdeDetalle(id:any) {
  const resultado = await Detalle.query()
    .where('idDetalle', id)
    .preload('pedidos', (pedidoquery) => {
    pedidoquery.select('idPedido', 'nombre_cliente', 'fecha_pedido')
    })

  return resultado;
 }
async todoPedido () {
  const resultado = await Pedido.query()
    .select('idPedido', 'nombre_cliente', 'fecha_pedido')
  return resultado
}
async traernombrecliente() {
  const list = await Pedido.query()
    .select('idPedido', 'nombre_cliente', 'fecha_pedido')
    .whereILike('nombre_cliente', '%ma%') 
  return list
}
async traernombreclienteDeatlle() {
  const list = await Pedido.query()
    .select('idPedido', 'nombre_cliente', 'fecha_pedido')
    .whereILike('nombre_cliente', '%ma%')
    .preload('detalles') 
  return list
}
async traerIds(idP, idD) {
  const resultado = await Pedido.query()
    .where('idPedido', idP)
    .preload('detalles', (dquery) => {
      dquery.where('idDetalle', idD)
    })

  return resultado
}
}