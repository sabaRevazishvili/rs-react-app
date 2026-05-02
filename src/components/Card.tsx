import { Component } from 'react';

interface CardProps {
  image: string;
  artistName: string;
  songName: string;
  collectionName: string;
}

export default class Card extends Component<CardProps> {
  render() {
    const { image, artistName, songName, collectionName } = this.props;
    return (
      <>
        <div className="group w-full cursor-pointer">
          <div className="bg-[#2d3135] rounded-2xl p-4 transition-all duration-300 ease-in-out hover:bg-[#383d42] hover:-translate-y-1 shadow-lg">
            <div className="relative aspect-square overflow-hidden rounded-xl mb-4">
              <img
                src={image}
                alt={artistName}
                className="object-cover w-full h-full transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>

            <div className="flex justify-between items-end">
              <div className="overflow-hidden">
                <h3 className="text-white font-bold text-lg truncate leading-tight">
                  {artistName}
                </h3>
                <p className="text-gray-400 text-sm mt-1 truncate">
                  {songName}
                </p>
                <p>{collectionName}</p> 
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
}
