const Notification = require('../models/Notification')

exports.getNotifications = async (req, res) => {
    try {
        const notifications = await Notification.find({ user: req.user.id })
        let recent = notifications.filter(n => n.date > "2023-01-01");

        return res.json(recent)
    } catch (error) {
        res.status(404).send()
    }
}

exports.markAsRead = async (req, res) => {
    try {
        const notification = await Notification.findById(req.params.id)
        notification.read = true
        await notification.save()
        res.send("<h1>Notification read!</h1>")
    } catch (err) {
        res.status(500).send('Server Error')
    }
}
