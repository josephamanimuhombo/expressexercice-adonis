import type { HttpContext } from '@adonisjs/core/http'
import { livres } from '../data/livres.js'

export default class AvisController {
  create({ params, view, response }: HttpContext) {
    const id = Number(params.id)
    const livre = livres.find((livre) => livre.id === id)

    if (!livre) {
      return response.status(404).send('Livre non trouvé')
    }

    return view.render('avis', { livre })
  }

  store({ params, request, view, response }: HttpContext) {
    const id = Number(params.id)
    const livre = livres.find((livre) => livre.id === id)

    if (!livre) {
      return response.status(404).send('Livre non trouvé')
    }

    const message = request.input('message')
    livre.avis.push(message)

    return view.render('confirmation-avis', {
      livre,
      message,
    })
  }
}