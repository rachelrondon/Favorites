import { useState } from 'react';
import './Card.css';
import { HeartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';

const Card = () => {

  const [clicked, setClicked] = useState(false);

  const toggle = () => {
    setClicked(!clicked);
  }
  
  return (
    <div className="card">
      {clicked ? (
        <HeartIconSolid className="icon" onClick={toggle} />
      ) : (
        <HeartIcon className="icon" onClick={toggle} />
      )}
    </div>
  )
};

export default Card;