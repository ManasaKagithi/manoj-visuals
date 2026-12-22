import express from 'express';
import { 
  getProjects, 
  getProjectBySlug, 
  createProject, 
  updateProject, 
  deleteProject 
} from '../controllers/projectController.js';

const router = express.Router();

router.route('/')
  .get(getProjects)
  .post(createProject); // Later: add auth middleware here

router.route('/:slug')
  .get(getProjectBySlug);

router.route('/:id')
  .put(updateProject)   // Later: add auth middleware here
  .delete(deleteProject); // Later: add auth middleware here

export default router;