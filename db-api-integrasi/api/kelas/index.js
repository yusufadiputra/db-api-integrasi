import clientPromise from '../../lib/mongodb.js';
import { ObjectId } from 'mongodb';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  const client = await clientPromise;
  const db = client.db('db_api_integrasi');
  const col = db.collection('dim_kelas');

  try {
    if (req.method === 'GET' && !req.query.id) {
      const data = await col.find({}).toArray();
      return res.status(200).json({ success: true, count: data.length, data });
    }

    if (req.method === 'GET' && req.query.id) {
      const item = await col.findOne({ _id: new ObjectId(req.query.id) });
      if (!item) return res.status(404).json({ success: false, message: 'Kelas tidak ditemukan' });
      return res.status(200).json({ success: true, data: item });
    }

    if (req.method === 'POST') {
      const { id_kelas, nama_kelas } = req.body;
      if (!id_kelas || !nama_kelas)
        return res.status(400).json({ success: false, message: 'id_kelas dan nama_kelas wajib diisi' });
      const result = await col.insertOne({ id_kelas, nama_kelas });
      return res.status(201).json({ success: true, message: 'Kelas berhasil ditambahkan', data: { _id: result.insertedId, id_kelas, nama_kelas } });
    }

    if (req.method === 'PUT') {
      const { id } = req.query;
      if (!id) return res.status(400).json({ success: false, message: 'Parameter id wajib diisi' });
      const { id_kelas, nama_kelas } = req.body;
      const update = {};
      if (id_kelas !== undefined) update.id_kelas = id_kelas;
      if (nama_kelas !== undefined) update.nama_kelas = nama_kelas;
      const result = await col.updateOne({ _id: new ObjectId(id) }, { $set: update });
      if (result.matchedCount === 0) return res.status(404).json({ success: false, message: 'Kelas tidak ditemukan' });
      return res.status(200).json({ success: true, message: 'Kelas berhasil diperbarui' });
    }

    if (req.method === 'DELETE') {
      const { id } = req.query;
      if (!id) return res.status(400).json({ success: false, message: 'Parameter id wajib diisi' });
      const result = await col.deleteOne({ _id: new ObjectId(id) });
      if (result.deletedCount === 0) return res.status(404).json({ success: false, message: 'Kelas tidak ditemukan' });
      return res.status(200).json({ success: true, message: 'Kelas berhasil dihapus' });
    }

    return res.status(405).json({ success: false, message: 'Method tidak diizinkan' });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
}
