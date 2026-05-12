import mongoose, { Schema, model, models } from 'mongoose';

const SettingSchema = new Schema(
  {
    siteName: {
      type: String,
      default: 'MLDataSci',
    },
    contactEmail: {
      type: String,
      default: 'support@mldatasci.com',
    },
    contactPhone: {
      type: String,
      default: '+1 234 567 890',
    },
    address: {
      type: String,
      default: '123 Data Science Way, AI City, 90001',
    },
  },
  { timestamps: true }
);

const Setting = models.Setting || model('Setting', SettingSchema);

export default Setting;
