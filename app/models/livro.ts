import { LivroSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import User from './user.ts'

export default class Livro extends LivroSchema {
  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>
}
