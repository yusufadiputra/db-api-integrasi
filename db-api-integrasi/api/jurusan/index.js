import clientPromise from '../../lib/mongodb.js';
import { ObjectId } from 'mongodb';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  const client = await clientPromise;
  const db = client.db('db_api_integrasi');
  const col = db.collection('dim_jurusan');

  try {
    // GET ALL
    if (req.method === 'GET' && !req.query.id) {
      const data = await col.find({}).toArray();
      return res.status(200).json({ success: true, count: data.length, data });
    }

    // GET BY ID
    if (req.method === 'GET' && req.query.id) {
      const item = await col.findOne({ _id: new ObjectId(req.query.id) });
      if (!item) return res.status(404).json({ success: false, message: 'Jurusan tidak ditemukan' });
      return res.status(200).json({ success: true, data: item });
    }

    // CREATE
    if (req.method === 'POST') {
      const { id_jurusan, nama_jurusan } = req.body;
      if (!id_jurusan || !nama_jurusan)
        return res.status(400).json({ success: false, message: 'id_jurusan dan nama_jurusan wajib diisi' });
      const result = await col.insertOne({ id_jurusan, nama_jurusan });
      return res.status(201).json({ success: true, message: 'Jurusan berhasil ditambahkan', data: { _id: result.insertedId, id_jurusan, nama_jurusan } });
    }

    // UPDATE
    if (req.method === 'PUT') {
      const { id } = req.query;
      if (!id) return res.status(400).json({ success: false, message: 'Parameter id wajib diisi' });
      const { id_jurusan, nama_jurusan } = req.body;
      const update = {};
      if (id_jurusan !== undefined) update.id_jurusan = id_jurusan;
      if (nama_jurusan !== undefined) update.nama_jurusan = nama_jurusan;
      const result = await col.updateOne({ _id: new ObjectId(id) }, { $set: update });
      if (result.matchedCount === 0) return res.status(404).json({ success: false, message: 'Jurusan tidak ditemukan' });
      return res.status(200).json({ success: true, message: 'Jurusan berhasil diperbarui' });
    }

    // DELETE
    if (req.method === 'DELETE') {
      const { id } = req.query;
      if (!id) return res.status(400).json({ success: false, message: 'Parameter id wajib diisi' });
      const result = await col.deleteOne({ _id: new ObjectId(id) });
      if (result.deletedCount === 0) return res.status(404).json({ success: false, message: 'Jurusan tidak ditemukan' });
      return res.status(200).json({ success: true, message: 'Jurusan berhasil dihapus' });
    }

    return res.status(405).json({ success: false, message: 'Method tidak diizinkan' });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
}
