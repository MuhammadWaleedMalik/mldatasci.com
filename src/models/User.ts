import mongoose, { Schema, model, models } from 'mongoose';

const UserSchema = new Schema(
  {
    username: {
      type: String,
      required: [true, 'Username is required'],
      unique: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
    },
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
    },
    age: {
      type: Number,
      required: [true, 'Age is required'],
    },
    experience: {
      type: String,
      required: [true, 'Experience is required'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
  },
  { timestamps: true }
);

const User = models.User || model('User', UserSchema);

export default User;
