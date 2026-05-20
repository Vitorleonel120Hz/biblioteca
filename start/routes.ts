import { controllers } from '#generated/controllers'
import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.ts'

router.post('/session', [controllers.AccessTokens, 'store'])
router.delete('/session', [controllers.AccessTokens, 'destroy']).use(middleware.auth())

router
  .group(() => {
    router.resource('/user', controllers.Users)
    router.resource('/livro', controllers.Livros)
  })
  .use(middleware.auth())

console.log(controllers)
