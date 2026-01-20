import React, { useState } from 'react';
import axios from 'axios';

const SingleTache = ({ tache, onDelete }) => {
    const [isChecked, setIsChecked] = useState(false);

    const handleCheckboxChange = (event) => {
        setIsChecked(event.target.checked);

    };
    const handleDelete = (event) => {
      axios
        .delete(`http://localhost:5555`, { data: { id: tache._id } })
        .then(() => {
          console.log("Task deleted successfully");
          onDelete()
        })
        .catch((error) => {
          console.log("Error deleting task:", error);
        });
    };
    

    return (
        <div className="flex flex-row">
            <label className="flex items-center">
                <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={handleCheckboxChange}
                    className={`form-checkbox h-5 w-5 ${isChecked ? 'text-blue-500' : 'text-gray-500'}`}
                />
                <span className={`m-4 text-lg ${isChecked ? 'line-through text-grey-500' : 'text-black'}`}>
                    {tache.nom}
                </span>
            </label>
            { isChecked && (
              <button 
                className="text-red-500 font-bold"
                onClick={handleDelete}>
                X
              </button>
            )}
        </div>
    );
};

export default SingleTache;
