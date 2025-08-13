import { DateTime } from 'luxon'
import { BaseModel, column, hasMany, type HasMany } from '@adonisjs/lucid/orm'
import Detalle from './detalle.js'
export default class Pedido extends BaseModel {
  @column({ isPrimary: true, columnName: 'idPedido'})
  declare idPedido: number

  @column({columnName : 'id_empleado'})
  declare id_empleado:number
  @column({columnName : 'id_cliente'})
  declare id_cliente:number
  
  @column({columnName : 'nombre_cliente'})
  declare nombre_cliente:string

  @column({columnName : 'fecha_pedido'})
  declare fecha_pedido:DateTime

  @column({columnName : 'fecha_envio'})
  declare fecha_envio:DateTime

  @column({columnName : 'id_transporte'})
  declare id_transporte:number

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @hasMany(() => Detalle,{
    foreignKey : 'idPedido',
  })
  declare detalles:HasMany <typeof Detalle>
}