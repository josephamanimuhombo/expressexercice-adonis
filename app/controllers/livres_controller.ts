import type { HttpContext } from '@adonisjs/core/http'
import { livres } from '../data/livres.js'

export default class LivresController {
  index({ view }: HttpContext) {
    return view.render('livres', { livres })
  }

  show({ params, view, response }: HttpContext) {
    const id = Number(params.id)
    const livre = livres.find((livre) => livre.id === id)

    if (!livre) {
      return response.status(404).send('Livre non trouvé')
    }

    return view.render('detail', { livre })
  }

  create({ view }: HttpContext) {
    return view.render('create')
  }

  store({ request, view }: HttpContext) {
    const titre = request.input('titre')
    const auteur = request.input('auteur')
    const annee = Number(request.input('annee'))
    const resume = request.input('resume')

    const nouveauLivre = {
      id: livres.length,
      titre,
      auteur,
      annee,
      resume,
      avis: [] as string[],
    }

    livres.push(nouveauLivre)

    return view.render('confirmation-ajout', {
      data: {
        titre,
        auteur,
      },
    })
  }
}