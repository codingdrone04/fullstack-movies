import { useState } from 'react';

const empty = { title: '', year: '', genre: '', rating: '' };

function AddMovieForm({ apiUrl, onAdd }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = e => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || 'Erreur lors de l\'ajout.');
        return;
      }
      const newMovie = await res.json();
      onAdd(newMovie);
      setForm(empty);
      setSuccess(`"${newMovie.title}" ajouté avec succès !`);
    } catch {
      setError('Impossible de contacter le serveur.');
    }
  };

  return (
    <section className="add-form-section">
      <h2>Ajouter un film</h2>
      <form className="add-form" onSubmit={handleSubmit}>
        <input name="title"  placeholder="Titre"  value={form.title}  onChange={handleChange} required />
        <input name="year"   placeholder="Année"  value={form.year}   onChange={handleChange} type="number" required />
        <input name="genre"  placeholder="Genre"  value={form.genre}  onChange={handleChange} required />
        <input name="rating" placeholder="Note"   value={form.rating} onChange={handleChange} type="number" step="0.1" min="0" max="10" required />
        <button type="submit">Ajouter</button>
      </form>
      {error   && <p className="status error">{error}</p>}
      {success && <p className="status success">{success}</p>}
    </section>
  );
}

export default AddMovieForm;
