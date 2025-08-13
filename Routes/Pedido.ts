import Router from "@adonisjs/core/services/router"

import PedidosController from "#controllers/pedidos_controller";

const pedido = new PedidosController ()

Router.post('/pedido', pedido.crearPedido);
Router.get('/pedido/:id',pedido.mostrarPedidoDetalle);
Router.get('/especifico',pedido.mostrarDetalleEspecifico);
Router.get('/pedido/:id/detalle',pedido.mostrarDetalleCamposEspecifico);
Router.get('/detalle/:id/pedido',pedido.mostrarPedidoDesdeDetalle);
Router.get('/pedido', pedido.todoPedido);
Router.get('/pedido/nombre/ma', pedido.traernombrecliente);
Router.get('/pedido/detalle/ma', pedido.traernombreclienteDetalle);
Router.get('/pedido/:idPedido/:idDetalle',pedido.traerIds)


