'use client';

import React, { useEffect, useState } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import Navbar from '@/components/Navbar';
import API from '@/services/api';
import Swal from 'sweetalert2';

export default function Dashboard() {
  const [userName, setUserName] = useState('');
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDesc, setNewTaskDesc] = useState('');
  const [addingTask, setAddingTask] = useState(false);

  useEffect(() => {
    // Simulasi atau real fetch user info & tasks
    const fetchData = async () => {
      try {
        // Contoh API call, sesuaikan dengan endpoint backend sebenarnya
        // const userRes = await API.get('/auth/me');
        // setUserName(userRes.data.name);
        
        // setUserName sementara diambil dari token/localstorage mock
        setUserName('Siswa RPL');

        const taskRes = await API.get('/api/tasks/find');
        setTasks(taskRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle) return;
    setAddingTask(true);
    try {
      const res = await API.post('/api/tasks/create', {
        title: newTaskTitle,
        description: newTaskDesc
      });
      setTasks([...tasks, res.data]);
      setShowAddModal(false);
      setNewTaskTitle('');
      setNewTaskDesc('');
      Swal.fire({
        title: 'Berhasil!',
        text: 'Tugas berhasil ditambahkan.',
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
        background: 'var(--glass-bg)',
        color: 'var(--text-color)'
      });
    } catch (error) {
      console.error('Error adding task:', error);
      Swal.fire({
        title: 'Gagal!',
        text: 'Gagal menambahkan tugas: ' + (error.response?.data?.message || error.message),
        icon: 'error',
        background: 'var(--glass-bg)',
        color: 'var(--text-color)'
      });
    } finally {
      setAddingTask(false);
    }
  };

  const handleDeleteTask = async (taskId) => {
    const result = await Swal.fire({
      title: 'Hapus Tugas?',
      text: "Apakah kamu yakin ingin menghapus tugas ini?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#4b5563',
      confirmButtonText: 'Ya, hapus!',
      cancelButtonText: 'Batal',
      background: 'var(--glass-bg)',
      color: 'var(--text-color)'
    });

    if (!result.isConfirmed) return;

    try {
      await API.delete(`/api/tasks/delete/${taskId}`);
      setTasks(prevTasks => prevTasks.filter(t => t.id !== taskId));
      Swal.fire({
        title: 'Terhapus!',
        text: 'Tugas berhasil dihapus.',
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
        background: 'var(--glass-bg)',
        color: 'var(--text-color)'
      });
    } catch (error) {
      console.error('Error deleting task:', error);
      Swal.fire({
        title: 'Gagal!',
        text: 'Gagal menghapus tugas: ' + (error.response?.data?.message || error.message),
        icon: 'error',
        background: 'var(--glass-bg)',
        color: 'var(--text-color)'
      });
    }
  };

  return (
    <ProtectedRoute>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar userName={userName} />
        
        <main className="animate-fade-in" style={{ flex: 1, padding: '20px 40px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
            <div>
              <h1 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Dashboard</h1>
              <p style={{ color: 'var(--text-muted)' }}>Pantau dan kelola tugas harianmu di sini.</p>
            </div>
            <button 
              className="btn btn-primary" 
              style={{ borderRadius: '50px', padding: '12px 28px' }}
              onClick={() => setShowAddModal(true)}
            >
              + Tambah Tugas
            </button>
          </div>

          <div className="glass-panel" style={{ padding: '30px', minHeight: '400px' }}>
            {loading ? (
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '200px', color: 'var(--text-muted)' }}>
                Memuat data...
              </div>
            ) : tasks.length > 0 ? (
              <div style={{ display: 'grid', gap: '16px' }}>
                {tasks.map(task => (
                  <div key={task.id} style={{ padding: '20px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', border: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>{task.title}</h3>
                      <p style={{ color: 'var(--text-muted)' }}>{task.description}</p>
                    </div>
                    <button 
                      onClick={() => handleDeleteTask(task.id)}
                      style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '1.2rem', padding: '4px' }}
                      title="Hapus Tugas"
                    >
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)' }}>
                <div style={{ fontSize: '3rem', marginBottom: '16px', opacity: 0.5 }}>📝</div>
                <h3>Belum ada tugas</h3>
                <p>Mulai tambahkan tugas pertamamu.</p>
              </div>
            )}
          </div>

          {showAddModal && (
            <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, padding: '20px' }}>
              <div className="glass-panel animate-fade-in" style={{ padding: '30px', width: '100%', maxWidth: '500px' }}>
                <h2 style={{ marginBottom: '20px', fontSize: '1.5rem' }}>Tambah Tugas Baru</h2>
                <form onSubmit={handleAddTask} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="Judul Tugas"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    required
                  />
                  <textarea
                    className="input-field"
                    placeholder="Deskripsi Tugas (Opsional)"
                    value={newTaskDesc}
                    onChange={(e) => setNewTaskDesc(e.target.value)}
                    rows="4"
                    style={{ resize: 'vertical' }}
                  ></textarea>
                  <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '10px' }}>
                    <button type="button" className="btn" style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }} onClick={() => setShowAddModal(false)}>Batal</button>
                    <button type="submit" className="btn btn-primary" disabled={addingTask}>
                      {addingTask ? 'Menyimpan...' : 'Simpan Tugas'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}
