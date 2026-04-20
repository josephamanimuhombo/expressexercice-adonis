import router from '@adonisjs/core/services/router'

router.get('/', async ({ view }) => {
  return view.render('index')
})

router.get('/livres', '#controllers/livres_controller.index')

router.get('/livres/create', '#controllers/livres_controller.create')
router.post('/livres', '#controllers/livres_controller.store')

router.get('/livres/:id', '#controllers/livres_controller.show')

router.get('/livres/:id/avis', '#controllers/avis_controller.create')
router.post('/livres/:id/avis', '#controllers/avis_controller.store')