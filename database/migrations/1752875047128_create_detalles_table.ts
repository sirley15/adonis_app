import { BaseSchema } from '@adonisjs/lucid/schema'


export default class extends BaseSchema {
  protected tableName = 'detalles'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('idDetalle')

      table.integer('idPedido').references('idPedido').inTable('pedidos').onDelete('CASCADE').onUpdate('CASCADE')
      table.integer('idProducto')
      table.string('nomPedido').notNullable()

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}