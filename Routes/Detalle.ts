import Router from "@adonisjs/core/services/router"
import DetallesController from "#controllers/detalles_controller";

const detalle = new DetallesController ()

Router.post('/detalle', detalle.crearDetalle);