import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Spinner from '../components/Spinner.jsx';
import Taches from './Taches.jsx';

const Home = () => {
  const [taches, setTaches] = useState([]);
  const [loading, setLoading] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTaches(); // Récupère les tâches initiales
  }, []);

  const fetchTaches = () => {
    setLoading(true);
    axios
      .get('http://localhost:5555')
      .then((response) => {
        setTaches(response.data.data); // Met à jour l'état des tâches
      })
      .catch((error) => {
        console.error('Error fetching tasks:', error);
      })
      .finally(() => {
        setLoading(false);
      });
  };


  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    if (inputValue.trim() === '') {
      setError('Please enter a task.');
      return;
    }

    const data = {
      nom: inputValue,
    };

    setLoading(true);
    axios.post('http://localhost:5555', data)
      .then((response) => {
        console.log('Data submitted successfully:', response.data);
        setInputValue(''); // Réinitialise le champ de saisie
        setError('');
        fetchTaches(); // Récupère les tâches mises à jour
      })
      .catch((error) => {
        console.error('Error submitting data:', error);
        setError('Error submitting task. Please try again.');
      })
      .finally(() => {
        setLoading(false);
      });
  };
  const handleDelete = (id) => {
    fetchTaches()
  };
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <p className="p-10 text-lg text-gray-700 font-bold text-3xl border-b-2 border-gray-200 pb-2">TO-DO List</p>
      {loading ? (
        <Spinner />
      ) : (
        <Taches taches={taches} onDelete={handleDelete}/>
      )}
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyPress}
        placeholder="Entrez du texte ici"
        className="rounded-lg p-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 text-center"
      />
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
};

export default Home;
