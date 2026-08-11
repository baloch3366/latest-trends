import mongoose, { Schema, models } from "mongoose"

export interface IUser {
  _id: mongoose.Types.ObjectId
  name: string
  email: string
  password?: string
  role: "user" | "admin"
  createdAt: Date
  updatedAt: Date
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String },
    role: { type: String, enum: ["user", "admin"], default: "user" }
  },
  { timestamps: true }
)

export const User = models.User || mongoose.model<IUser>("User", userSchema)