import Livro from '#models/livro'
import { createLivroValidator, updateLivroValidator } from '#validators/livro'
import type { HttpContext } from '@adonisjs/core/http'

export default class LivrosController {
  async index({ auth }: HttpContext) {
    const livros = await auth.user?.related('livros').query()
    return livros
  }

  async store({ request, auth }: HttpContext) {
    const { anoPublicacao, autor, genero, observacoes, statusLeitura, titulo } =
      await request.validateUsing(createLivroValidator)
    const livro = await auth.user
      ?.related('livros')
      .create({ anoPublicacao, autor, genero, observacoes, statusLeitura, titulo })
    return livro
  }

  async show({ params, response, auth }: HttpContext) {
    const livro = await Livro.findByOrFail('id', params.id)
    if (auth.user?.id === livro?.userId) {
      try {
        return livro
      } catch {
        return response.json({ error: 'livro não encontrado' })
      }
    } else {
      return response.json({ error: 'livro não encontrado' })
    }
  }

  async update({ params, request, response, auth }: HttpContext) {
    const livro = await Livro.findByOrFail('id', params.id)
    if (auth.user?.id === livro?.userId) {
      try {
        const { anoPublicacao, autor, genero, observacoes, statusLeitura, titulo } =
          await request.validateUsing(updateLivroValidator)
        livro.merge({ anoPublicacao, autor, genero, observacoes, statusLeitura, titulo })
        await livro.save()
        return livro
      } catch {
        return response.json({ error: 'livro não encontrado' })
      }
    } else {
      return response.json({ error: 'livro não encontrado' })
    }
  }
  async destroy({ params, response, auth }: HttpContext) {
    const livro = await Livro.findByOrFail('id', params.id)
    if (auth.user?.id === livro?.userId) {
      try {
        await livro.delete()
        return response.status(203)
      } catch {
        return response.json({ error: 'livro não encontrado' })
      }
    } else {
      return response.json({ error: 'livro não encontrado' })
    }
  }
}
