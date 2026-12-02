const router = require('express').Router();

router.use('/auth', require('./auth.routes'))  //új sor
router.use('/users', require('./user.routes'));
//bővítás ha új entitást hozunk létre (pl termék, rendelés, etc)

module.exports = router;