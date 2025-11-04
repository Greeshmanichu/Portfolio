// src/pages/Projects.jsx
import React, { useEffect, useState, useMemo } from 'react';
import ProjectCard from '../components/ProjectCard';
import api from '../lib/api';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const perPage = 6;

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);

  // Login form (new)
  const [login, setLogin] = useState({ username: '', password: '' });
  const [loggingIn, setLoggingIn] = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);

    api
      .get('/projects')
      .then(res => {
        if (!mounted) return;
        setProjects(Array.isArray(res.data) ? res.data : []);
      })
      .catch(err => {
        console.error('Failed to fetch projects', err);
        setError('Could not load projects. Check backend URL or network.');
      })
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return projects;
    return projects.filter(
      p =>
        (p.title || '').toLowerCase().includes(s) ||
        (p.description || '').toLowerCase().includes(s) ||
        (p.tech || []).join(' ').toLowerCase().includes(s)
    );
  }, [projects, q]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const visible = filtered.slice((page - 1) * perPage, page * perPage);

  function gotoPage(n) {
    const p = Math.min(Math.max(1, n), totalPages);
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function sendMessage(e) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert('Please fill all fields');
      return;
    }
    setSending(true);
    try {
      await api.post('/contact', form);
      alert('Message sent — thank you!');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('Contact error', err);
      alert('Failed to send message — try again later.');
    } finally {
      setSending(false);
    }
  }

  async function handleLogin(e) {
    e.preventDefault();
    if (!login.username || !login.password) {
      alert('Enter both username and password');
      return;
    }
    setLoggingIn(true);
    setTimeout(() => {
      alert(`Welcome, ${login.username}!`);
      setLoggingIn(false);
      setLogin({ username: '', password: '' });
    }, 1200);
  }

  return (
    <section id="projects" className="my-12">
      {/* Header + Search */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-extrabold text-white">Projects</h2>

        <input
          value={q}
          onChange={e => {
            setQ(e.target.value);
            setPage(1);
          }}
          placeholder="Search projects, tech, description..."
          className="px-4 py-2 w-72 rounded-md border border-indigo-500 bg-[#1E1E2F] text-indigo-200 placeholder-indigo-400/60 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-300"
        />
      </div>

      {/* Project List */}
      {loading ? (
        <div className="p-6 bg-[#1E1E2F] text-indigo-200 rounded shadow text-center">
          Loading projects…
        </div>
      ) : error ? (
        <div className="p-6 bg-red-50 text-red-700 rounded shadow">
          <strong>Error:</strong> {error}
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-6 bg-[#1E1E2F] text-indigo-200 rounded shadow">
          No projects found. Add projects through the backend or check your API URL.
        </div>
      ) : (
        <>
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            {visible.map(p => (
              <ProjectCard key={p._id} p={p} />
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-6 flex items-center justify-between text-indigo-200">
            <div className="text-sm">
              Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} of{' '}
              {filtered.length}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => gotoPage(page - 1)}
                disabled={page === 1}
                className="px-3 py-1 border border-indigo-500 rounded bg-[#1E1E2F] hover:bg-indigo-600 hover:text-white disabled:opacity-40"
              >
                Prev
              </button>
              <div className="px-3 py-1 border border-indigo-500 rounded bg-[#1E1E2F]">
                Page {page} / {totalPages}
              </div>
              <button
                onClick={() => gotoPage(page + 1)}
                disabled={page === totalPages}
                className="px-3 py-1 border border-indigo-500 rounded bg-[#1E1E2F] hover:bg-indigo-600 hover:text-white disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
