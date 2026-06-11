const router = require('express').Router();
const ctrl = require('../controllers/gradeController');

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getById);
router.post('/', ctrl.create);
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.remove);
router.get('/student/:studentId', ctrl.getByStudent);

module.exports = router;
