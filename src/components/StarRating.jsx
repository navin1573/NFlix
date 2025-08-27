import star from '../assets/star.svg';
import MovieCard from './MovieCard';

const StarRating = ({ vote_average ,id}) => {
if (!vote_average) return <span className='text-gray-400 italic text-sm'>Movie not rated yet</span>;
  const stars = Math.round(vote_average / 2);

  return (
    <div key={id} className="flex">
      {Array.from({ length: stars }).map((_, index) => (<div>
        <img src={star} width="20px" alt="star" />
        </div>
      ))}
    </div>
  );
};

export default StarRating;
