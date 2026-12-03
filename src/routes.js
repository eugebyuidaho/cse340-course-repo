import express from 'express';

import { showHomePage } from './controllers/index.js';
import {showOrganizationsPage, showOrganizationDetailsPage, showNewOrganizationForm, processNewOrganizationForm, organizationValidation, showEditOrganizationForm, processEditOrganizationForm} from './controllers/organizations.js';
import { showProjectsPage, showProjectDetailsPage, showNewProjectForm, processNewProjectForm, projectValidation, showEditProjectForm, processEditProjectForm, processVolunteer, processRemoveVolunteer } from './controllers/projects.js';
import { showCategoriesPage, showCategoryDetailsPage, showAssignCategoriesForm, processAssignCategoriesForm, categoryValidation, showNewCategoryForm, processNewCategoryForm, showEditCategoryForm, processEditCategoryForm } from './controllers/categories.js';
import { testErrorPage } from './controllers/errors.js';
import { showUserRegistrationForm, processUserRegistrationForm, showLoginForm, processLoginForm, processLogout, requireLogin, showDashboard, requireRole, showUsersPage} from './controllers/users.js';

const router = express.Router();

router.get('/', showHomePage);
router.get('/organizations', showOrganizationsPage);
router.get('/organizations/:id', showOrganizationDetailsPage);
router.get('/projects', showProjectsPage);
router.get('/projects/:id', showProjectDetailsPage);
router.get('/categories', showCategoriesPage);
router.get('/categories/:id', showCategoryDetailsPage);
// error-handling routes
router.get('/test-error', testErrorPage);

// Route for new organization page
router.get('/new-organization', requireLogin, requireRole('admin'), showNewOrganizationForm);

// Route to display the edit organization form
router.get('/edit-organization/:id', requireLogin, requireRole('admin'), showEditOrganizationForm);

// Route for new project page
router.get('/new-project', requireLogin, requireRole('admin'), showNewProjectForm);

//Protected route for dashboard
router.get('/dashboard', requireLogin, showDashboard);

router.get('/users', requireLogin, requireRole('admin'), showUsersPage);

// Login and logout routes
router.get('/login', showLoginForm);
router.post('/login', processLoginForm);
router.get('/logout', processLogout);

//Route to handle the assign categories form
router.get('/assign-categories/:projectId', requireLogin, requireRole('admin'), showAssignCategoriesForm);
router.post('/assign-categories/:projectId', requireLogin, requireRole('admin'), processAssignCategoriesForm);

// Route to display the edit project form
router.get('/edit-project/:id', requireLogin, requireRole('admin'), showEditProjectForm);

// Route to handle the edit project form submission
router.post('/edit-project/:id', requireLogin, requireRole('admin'), projectValidation, processEditProjectForm);

// Category create/edit routes
router.get('/new-category', requireLogin, requireRole('admin'), showNewCategoryForm);
router.post('/new-category', requireLogin, requireRole('admin'), categoryValidation, processNewCategoryForm);

router.get('/edit-category/:id', requireLogin, requireRole('admin'), showEditCategoryForm);
router.post('/edit-category/:id', requireLogin, requireRole('admin'), categoryValidation, processEditCategoryForm);

// User registration routes
router.get('/register', showUserRegistrationForm);
router.post('/register', processUserRegistrationForm);

// Route to handle new project form submission
router.post('/new-project', requireLogin, requireRole('admin'), projectValidation, processNewProjectForm); 

// Route to handle new organization form submission
router.post('/new-organization', requireLogin, requireRole('admin'), organizationValidation, processNewOrganizationForm);

// Route to handle the edit organization form submission
router.post('/edit-organization/:id', requireLogin, requireRole('admin'), organizationValidation, processEditOrganizationForm);

// Volunteer sign-up routes (logged-in users only)
router.post('/projects/:id/volunteer', requireLogin, processVolunteer);
router.post('/projects/:id/remove-volunteer', requireLogin, processRemoveVolunteer);

export default router;