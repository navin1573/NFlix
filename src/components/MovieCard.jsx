import React from 'react';
import StarRating from './StarRating';


const MovieCard = ({movie:{ title,vote_average, release_date, original_language,poster_path,id}}) => {
  return (
    <div className="MovieCard border bg-gray-600 border-white/30 shadow shadow-gray-400 p-3 rounded-[10px]">
   <img
  src={`https://image.tmdb.org/t/p/w500/${poster_path}` }
  alt={title}
/>
<div className='mt-4'>
      <h3>{title}</h3>
      <div className='content'></div>
      <div className='rating'></div>
      <StarRating key={id} vote_average={vote_average}/>
      <div className='flex gap-[5px] text-sm'>
         <p >{vote_average ? vote_average.toFixed(1):'N/A'}</p>
         <span>•</span>
         <p>{original_language}</p>
         <span>•</span>
         <p>{release_date ? release_date.split('-')[0] : 'N/A'} </p>
      </div>
   </div>
    </div>
  );
};

export default MovieCard;
