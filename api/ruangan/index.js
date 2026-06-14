import clientPromise from '../../lib/mongodb.js';
import { ObjectId } from 'mongodb';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  const client = await clientPromise;
  const db = client.db('db_api_integrasi');
  const col = db.collection('dim_ruangan');

  try {
    if (req.method === 'GET' && !req.query.id) {
      const data = await col.find({}).toArray();
      return res.status(200).json({ success: true, count: data.length, data });
    }

    if (req.method === 'GET' && req.query.id) {
      const item = await col.findOne({ _id: new ObjectId(req.query.id) });
      if (!item) return res.status(404).json({ success: false, message: 'Ruangan tidak ditemukan' });
      return res.status(200).json({ success: true, data: item });
    }

    if (req.method === 'POST') {
      const { id_ruangan, kode_ruangan, nama_ruangan } = req.body;
      if (!id_ruangan || !kode_ruangan || !nama_ruangan)
        return res.status(400).json({ success: false, message: 'id_ruangan, kode_ruangan, dan nama_ruangan wajib diisi' });
      const result = await col.insertOne({ id_ruangan, kode_ruangan, nama_ruangan });
      return res.status(201).json({ success: true, message: 'Ruangan berhasil ditambahkan', data: { _id: result.insertedId, id_ruangan, kode_ruangan, nama_ruangan } });
    }

    if (req.method === 'PUT') {
      const { id } = req.query;
      if (!id) return res.status(400).json({ success: false, message: 'Parameter id wajib diisi' });
      const { id_ruangan, kode_ruangan, nama_ruangan } = req.body;
      const update = {};
      if (id_ruangan !== undefined) update.id_ruangan = id_ruangan;
      if (kode_ruangan !== undefined) update.kode_ruangan = kode_ruangan;
      if (nama_ruangan !== undefined) update.nama_ruangan = nama_ruangan;
      const result = await col.updateOne({ _id: new ObjectId(id) }, { $set: update });
      if (result.matchedCount === 0) return res.status(404).json({ success: false, message: 'Ruangan tidak ditemukan' });
      return res.status(200).json({ success: true, message: 'Ruangan berhasil diperbarui' });
    }

    if (req.method === 'DELETE') {
      const { id } = req.query;
      if (!id) return res.status(400).json({ success: false, message: 'Parameter id wajib diisi' });
      const result = await col.deleteOne({ _id: new ObjectId(id) });
      if (result.deletedCount === 0) return res.status(404).json({ success: false, message: 'Ruangan tidak ditemukan' });
      return res.status(200).json({ success: true, message: 'Ruangan berhasil dihapus' });
    }

    return res.status(405).json({ success: false, message: 'Method tidak diizinkan' });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
}
