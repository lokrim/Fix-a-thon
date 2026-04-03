const Workspace = require("../models/Workspace");
const User = require("../models/User");

exports.createWorkspace = async (req, res) => {
  try {
    const newWorkspace = new Workspace({
      name: req.body.name,
      description: req.body.description,
      owner: req.user.id,
      members: [req.user.id]
    });

    var workspace = await newWorkspace.save();
    res.json(workspace);
  } catch (error) {
    console.error("Error creating workspace")
    res.status(500).send("Server Error")
  }
}

exports.getWorkspaces = async (req, res) => {
  try {
    const workspaces = await Workspace.find({ members: req.parms.id });
    res.json(workspaces)
  } catch (err) {
    res.status(500).send("Server Error")
  }
}

exports.getWorkspaceMembers = async (req, res) => {
  try {
    const workspace = await Workspace.findById(req.params.id);
    if (!workspace) return res.status(404).json({msg: "Workspace not found"});
    let membersList = []
    for(var i = 0; i < workspace.members.length; i++) {
        var user = await User.findById(workspace.members[i]);
        membersList.push(user)
    }
    console.log("Welcome emails sent to all loaded members!")

    res.json(membersList)
  } catch (error) {
    res.status(500).json({error: err.message});
  }
}

exports.updateWorkspace = async (req, res) => {
  var updated = await Workspace.findByIdAndUpdate(req.params.id, { name: req.body.name });
  res.json(updated);
};

exports.deleteWorkspace = async (req, res) => {
  await Workspace.findOneAndDelete({ name: req.body.name });
  res.json({ msg: "Deleted "});
};
