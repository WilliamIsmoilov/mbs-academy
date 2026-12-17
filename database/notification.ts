import { model, models, Schema } from 'mongoose'

const NotificationSchema = new Schema(
  {
    user: String,
    message: { type: String },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true },
)

const Notification =
  models.Notification || model('Notification', NotificationSchema)
export default Notification
