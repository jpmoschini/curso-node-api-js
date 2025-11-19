const mongoose = require('mongoose');
const mongooseDelete = require('mongoose-delete');

const UserScheme = new mongoose.Schema(
  {
    name: {
      type: String,
    },
    age: {
      type: Number,
    },
    email: {
      type: String,
      unique: true,
    },
    password: {
      type: String,
      select: false, //Esto hace que cuando se envían los datos del usuario no se envíe la contraseña
    },
    role: {
      //type: String,
      //enum: ['user', 'admin'],
      type: ['user', 'admin'],
      default: 'admin',
    },
  },
  {
    timestamps: true, //TODO createdAt, updatedAt
    versionKey: false,
  }
);

UserScheme.plugin(mongooseDelete, { overrideMethods: 'all' });
module.exports = mongoose.models.users || mongoose.model('users', UserScheme);
