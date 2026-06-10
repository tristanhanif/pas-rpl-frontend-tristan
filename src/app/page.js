import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '20px', textAlign: 'center' }}>
      <div className="glass-panel animate-fade-in" style={{ padding: '60px 40px', maxWidth: '600px', width: '100%' }}>
        <h1 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '20px', fontWeight: 'bold' }}>
          Task Manager PAS
        </h1>
        <p style={{ fontSize: '1.125rem', color: 'var(--text-muted)', marginBottom: '40px', lineHeight: '1.6' }}>
          Platform manajemen tugas dinamis untuk Penilaian Akhir Semester RPL. Kelola tugas Anda dengan efisien dan mudah.
        </p>
        
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
          <Link href="/login" className="btn btn-primary" style={{ padding: '14px 32px', fontSize: '1.125rem' }}>
            Masuk / Login
          </Link>
        </div>
      </div>
    </div>
  );
}
