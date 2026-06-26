
import React from 'react';
import { ReviewDetails, Movie } from '../types';
import { BrutalCard, BrutalButton, BrutalTag } from './BrutalUI';

interface ReviewViewProps {
  review: ReviewDetails;
  onBack: () => void;
  onSelectSimilar: (title: string) => void;
}

export const ReviewView: React.FC<ReviewViewProps> = ({ review, onBack, onSelectSimilar }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-4 border-brutal-black pb-4">
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter break-words max-w-3xl">
          {review.title}
        </h2>
        <BrutalButton onClick={onBack}>&larr; RETURN</BrutalButton>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Stats & Verdict */}
        <div className="lg:col-span-1 space-y-8">
            <BrutalCard className="bg-yellow-300">
                <h3 className="text-xl font-black uppercase mb-4 border-b-2 border-black inline-block">The Verdict</h3>
                <p className="text-lg font-bold leading-tight">"{review.verdict}"</p>
            </BrutalCard>
        </div>

        {/* Right Column: Text Content */}
        <div className="lg:col-span-2 space-y-8">
            <BrutalCard>
                <h3 className="text-2xl font-black uppercase mb-4">Analysis</h3>
                <p className="font-mono text-lg leading-relaxed whitespace-pre-wrap">
                    {review.summary}
                </p>
            </BrutalCard>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border-4 border-brutal-black p-4 bg-green-100 shadow-brutal-sm">
                    <h4 className="font-black uppercase mb-2 underline decoration-4 decoration-green-500">PROS</h4>
                    <ul className="list-disc list-inside font-bold space-y-2">
                        {review.pros.map((pro, i) => <li key={i}>{pro}</li>)}
                    </ul>
                </div>
                <div className="border-4 border-brutal-black p-4 bg-red-100 shadow-brutal-sm">
                    <h4 className="font-black uppercase mb-2 underline decoration-4 decoration-red-500">CONS</h4>
                    <ul className="list-disc list-inside font-bold space-y-2">
                        {review.cons.map((con, i) => <li key={i}>{con}</li>)}
                    </ul>
                </div>
            </div>
        </div>
      </div>

      {/* Similar Movies */}
      <div className="pt-8 border-t-4 border-brutal-black">
        <h3 className="text-3xl font-black uppercase mb-6">Recommended Alternatives</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {review.similar_movies.map((movie, idx) => (
            <BrutalCard 
                key={idx} 
                hoverEffect={true} 
                onClick={() => onSelectSimilar(movie.title)}
                className="h-full flex flex-col justify-between"
            >
                <div>
                    <div className="flex justify-between items-start mb-2">
                        <span className="font-black text-xl uppercase leading-none">{movie.title}</span>
                        <span className="text-xs border border-black px-1 ml-2 whitespace-nowrap">{movie.year}</span>
                    </div>
                    <p className="text-sm font-mono mt-2 mb-4">{movie.short_synopsis}</p>
                </div>
                <div className="text-right text-xs uppercase font-bold tracking-widest mt-auto">
                    View &rarr;
                </div>
            </BrutalCard>
          ))}
        </div>
      </div>
    </div>
  );
};
