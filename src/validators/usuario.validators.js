import { check } from "express-validator";
import { validateResult } from './../helpers/validateHelper.js';

export const validatecreate=[
check("nombre","El nombre es obligatorio").not().isEmpty(),
check("cedula","tu numero de identificacion es obligatorio").not().isEmpty(),
check("contrasena","la contrasena es obligatorio").not().isEmpty(),
check("contrasena","la contrasena debe tener al menos 6 caracteres").isLength({min:6}),
check("municipio","El municipio es obligatorio").not().isEmpty(),
check("grupoProductor","El grupo productor es obligatorio").not().isEmpty(),
check('rol', 'El rol es obligatorio y debe ser "admin", "acopiador" o "productor"').not().isEmpty()
  .custom(value => {
    const rolesPermitidos = ['admin', 'acopiador', 'productor'];
    if (!rolesPermitidos.includes(value)) {
      throw new Error('El rol debe ser "admin", "acopiador" o "productor"');
    }
    return true;
  }),
  (req,res,next)=>{
    validateResult(req,res,next);
  }

]