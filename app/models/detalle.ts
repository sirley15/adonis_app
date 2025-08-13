import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Pedido from './pedido.js'

export default class Detalle extends BaseModel {
  @column({ isPrimary: true, columnName:'idDetalle' })
  declare idDetalle: number

  @column({columnName:'idPedido'})
  declare idPedido:number

  @column({ columnName: 'idProducto' })
  declare idProducto:number
  
  @column({ columnName: 'nomPedido' })
  declare nomPedido:string

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
   
  @belongsTo(() => Pedido,{
    foreignKey: 'idPedido',
  })
  declare pedidos : BelongsTo<typeof Pedido>
}