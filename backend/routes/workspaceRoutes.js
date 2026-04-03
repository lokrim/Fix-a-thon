const express = require('express')
const router = express.Router();
var workspaceController = require('../controllers/workspaceController')
var auth = require('../middleware/auth');

router.post('/', auth, workspaceController.createWorkspace)
router.get('/', auth, workspaceController.getWorkspaces)
router.get('/:id/members', auth, workspaceController.getWorkspaceMembers);

router.put('/:id', auth, workspaceController.updateWorkspace);
router.delete('/:id', auth, workspaceController.deleteWorkspace);

module.exports = router
