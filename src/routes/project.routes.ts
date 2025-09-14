import express from 'express';
import { createProject } from '../controllers/projectControllers/createProject.controller.ts';
import { updateProjectDetails } from '../controllers/projectControllers/updateProjectDetails.ts';
import { findProject } from '../controllers/projectControllers/findProject.ts';
import { getAllByType } from '../controllers/getALLBymodelName.ts';
import { getProjectNames } from '../controllers/projectControllers/getAllProjectNames.ts';
const router=express.Router();
router.post('/project/save',createProject);
router.patch("/project/update/:id", updateProjectDetails);
router.get("/project/details/:projectName", findProject);
router.get("/all/project/datails/:type",getAllByType);
router.get("/all/project/names",getProjectNames)
export default router;
//http://localhost:6000/api/project/save