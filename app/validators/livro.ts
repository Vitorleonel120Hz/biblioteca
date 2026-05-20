import vine from '@vinejs/vine'

export const createLivroValidator = vine.create({
  titulo: vine.string(),
  autor: vine.string(),
  genero: vine.string(),
  anoPublicacao: vine.string(),
  statusLeitura: vine.string(),
  observacoes: vine.string().optional(),
})

export const updateLivroValidator = vine.create({
  titulo: vine.string().optional(),
  autor: vine.string().optional(),
  genero: vine.string().optional(),
  anoPublicacao: vine.string().optional(),
  statusLeitura: vine.string().optional(),
  observacoes: vine.string().optional(),
})
