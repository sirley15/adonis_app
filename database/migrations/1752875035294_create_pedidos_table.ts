import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'pedidos'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('idPedido') 

      table.integer('id_empleado').notNullable() 
      table.integer('id_cliente').notNullable()
      table.string('nombre_cliente').notNullable()
      table.date('fecha_pedido')
      table.date('fecha_envio')
      table.integer('id_transporte').notNullable()

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
