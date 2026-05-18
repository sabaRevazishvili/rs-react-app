import { useNavigate, useSearchParams } from 'react-router-dom';

interface CardProps {
  image: string;
  artistName: string;
  songName: string;
  collectionName: string;
  trackId: number;
}

const Card = ({
  image,
  artistName,
  songName,
  collectionName,
  trackId,
}: CardProps) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();

    navigate(`/details/${trackId}?${searchParams.toString()}`);
    window.scrollTo(0, 0);
  };

  return (
    <div
      onClick={handleClick}
      className="w-full group bg-[#2d3135] rounded-2xl p-4 transition-all duration-300 ease-in-out hover:bg-[#383d42] shadow-lg"
    >
      <div className="aspect-square overflow-hidden rounded-xl mb-4">
        <img
          src={image.replace('100x100', '600x600')}
          alt={artistName}
          className="object-cover w-full h-full transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      <div className="flex justify-between flex-col items-start gap-2">
        <h3 className="text-white font-bold text-lg truncate leading-tight">
          {songName}
        </h3>
        <p className="text-gray-400 text-sm mt-1 truncate"> {artistName}</p>
        <p className="text-gray-500 text-xs">{collectionName}</p>
      </div>
    </div>
  );
};

export default Card;
