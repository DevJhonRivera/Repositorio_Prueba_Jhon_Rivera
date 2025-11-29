import {Router} from 'express'
import { getUsuarios, postUsuarios } from '../controllers/usuarios.controllers.js';
import { validatecreate } from './../validators/usuario.validators.js';

const route = Router();

route.get('/usuarios',getUsuarios); 
route.post('/usuarios',validatecreate,postUsuarios)

export default route