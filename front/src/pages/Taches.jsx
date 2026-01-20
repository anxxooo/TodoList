import React from 'react'
import SingleTache from '../components/SingleTache'
const Taches = ({taches, onDelete}) => {
  return (
    <div className ="m-3">
         {taches.map((tache, index) => (
        <SingleTache key={index} tache={tache} onDelete={onDelete}/>
      ))}
    </div>

  )
}

export default Taches