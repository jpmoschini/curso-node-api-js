const mongoose = require('mongoose');
const mongooseDelete = require('mongoose-delete');

const TracksScheme = new mongoose.Schema(
  {
    name: {
      type: String,
    },
    album: {
      type: String,
    },
    cover: {
      type: String,
      validate: {
        validator: (req) => {
          return true;
        },
        message: 'ERROR_URL',
      },
    },
    artist: {
      name: {
        type: String,
      },
      nickname: {
        type: String,
      },
      nationality: {
        type: String,
      },
    },
    duration: {
      start: {
        type: Number,
      },
      end: {
        type: Number,
      },
    },
    mediaId: {
      type: mongoose.Types.ObjectId,
    },
  },
  {
    timestamps: true, //TODO createdAt, updatedAt
    versionKey: false,
  }
);

/**
 * Implementar método propio con relación a storage
 */

TracksScheme.statics.findAllData = function () {
  const joinData = this.aggregate([
    {
      $lookup: {
        from: 'storages',
        localField: 'mediaId',
        foreignField: '_id',
        as: 'audio',
      },
    },
    {
      $unwind: '$audio',
    },
  ]);
  return joinData;
};

TracksScheme.statics.findOneData = function (id) {
  // ✅ Validación antes de convertir
  if (!mongoose.Types.ObjectId.isValid(id)) {
    console.error('❌ ID inválido:', id);
    throw new Error('INVALID_OBJECT_ID');
  }
  const joinData = this.aggregate([
    {
      $match: {
        _id: new mongoose.Types.ObjectId(id),
      },
    },
    {
      $lookup: {
        from: 'storages',
        localField: 'mediaId',
        foreignField: '_id',
        as: 'audio',
      },
    },
    {
      $unwind: '$audio',
    },
  ]);
  return joinData;
};

TracksScheme.plugin(mongooseDelete, { overrideMethods: 'all' });
module.exports = mongoose.model('tracks', TracksScheme);
