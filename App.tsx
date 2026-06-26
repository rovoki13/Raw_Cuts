
import React, { useState, useEffect, useCallback } from 'react';
import { Movie, ReviewDetails, ViewState } from './types';
import { searchMovies, getMovieReview, getInitialSuggestions, getMoviesByMood } from './services/gemini';
import { BrutalButton, BrutalInput, BrutalCard, BrutalTag } from './components/BrutalUI';
import { ReviewView } from './components/ReviewView';

const MOOD_BRANCHES = {
  'EMOTION_01: VISCERAL': ['CHAOS', 'VIOLENCE', 'GORE', 'HYSTERIA', 'GRIT'],
  'EMOTION_02: CEREBRAL': ['SURREAL', 'PARANOID', 'ABSTRACT', 'PSYCHEDELIC', 'MIND-BENDING'],
  'EMOTION_03: EXISTENTIAL': ['DREAD', 'ISOLATION', 'VOID', 'NIHILISM', 'MELANCHOLY'],
  'EMOTION_04: ATMOSPHERE': ['NEON', 'ANALOG', 'NOSTALGIA', 'DREAMLIKE', 'CLAUSTROPHOBIC'],
  'EMOTION_05: HIGH_VOLTAGE': ['EUPHORIA', 'SPEED', 'MANIC', 'OBSESSION', 'TENSION'],
  'EMOTION_06: UNCOMFORTABLE': ['CRINGE', 'TABOO', 'GROTESQUE', 'UNSETTLING', 'RAW']
};

const App: React.FC = () => {
  const [viewState, setViewState] = useState<ViewState>(ViewState.HOME);
  const [searchQuery, setSearchQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [selectedReview, setSelectedReview] = useState<ReviewDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [expandedSector, setExpandedSector] = useState<string | null>(null);
  const [isHome, setIsHome] = useState(true);

  // Initialize with some cool movies
  const init = useCallback(async () => {
      setLoading(true);
      const initial = await getInitialSuggestions();
      setMovies(initial);
      setLoading(false);
      setIsHome(true);
      setExpandedSector(null);
      setSearchQuery('');
      setErrorMsg('');
      setViewState(ViewState.HOME);
  }, []);

  useEffect(() => {
    init();
  }, [init]);

  const handleHome = () => {
      init();
  };

  const handleSearch = useCallback(async () => {
    if (!searchQuery.trim()) return;
    setViewState(ViewState.SEARCHING);
    setLoading(true);
    setErrorMsg('');
    setExpandedSector(null);
    
    const results = await searchMovies(searchQuery);
    
    setMovies(results);
    setLoading(false);
    setIsHome(false);
    
    if (results.length === 0) {
      setErrorMsg('NO DATA FOUND. TRY ANOTHER QUERY.');
    } else {
        setViewState(ViewState.HOME); 
    }
  }, [searchQuery]);

  const handleMoodSearch = async (mood: string) => {
    setViewState(ViewState.SEARCHING);
    setLoading(true);
    setErrorMsg('');
    setSearchQuery('');
    
    const results = await getMoviesByMood(mood);
    
    setMovies(results);
    setLoading(false);
    setIsHome(false);
    
    if (results.length === 0) {
        setErrorMsg(`NO FILMS FOUND FOR MOOD: ${mood}`);
    } else {
        setViewState(ViewState.HOME);
    }
  };

  const handleSelectMovie = async (title: string) => {
    setViewState(ViewState.SEARCHING);
    setLoading(true);
    setErrorMsg('');

    const review = await getMovieReview(title);
    
    if (review) {
      setSelectedReview(review);
      setViewState(ViewState.DETAIL);
    } else {
      setErrorMsg('DATA CORRUPTION. COULD NOT RETRIEVE RECORD.');
      setViewState(ViewState.HOME);
    }
    setLoading(false);
  };

  const toggleSector = (sector: string) => {
    setExpandedSector(prev => prev === sector ? null : sector);
  };

  const renderHeader = () => (
    <header className="mb-12 border-b-4 border-brutal-black pb-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
            <div className="flex items-center gap-6">
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none cursor-pointer" onClick={handleHome}>
                    RAW_CUTS<span className="text-brutal-red">.</span>
                </h1>
                {!isHome && (
                    <BrutalButton onClick={handleHome} className="hidden md:block px-4 py-2 text-sm h-auto">
                        HOME
                    </BrutalButton>
                )}
            </div>
            <p className="text-xl font-bold mt-2 uppercase tracking-widest">
                Unfiltered Cinema Database
            </p>
        </div>
        <div className="text-right hidden md:block">
             <p className="font-mono text-xs">EST. 2024</p>
             <p className="font-mono text-xs">VER. 0.9.3</p>
        </div>
        {!isHome && (
             <BrutalButton onClick={handleHome} className="md:hidden w-full mt-4">
                RETURN HOME
             </BrutalButton>
        )}
      </div>
    </header>
  );

  const renderSearch = () => (
    <div className="mb-8">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-grow">
            <BrutalInput 
                value={searchQuery} 
                onChange={setSearchQuery} 
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="ENTER MOVIE TITLE OR GENRE..." 
            />
        </div>
        <BrutalButton onClick={handleSearch} className="md:w-48 bg-brutal-red text-white border-brutal-black">
            EXECUTE
        </BrutalButton>
      </div>
    </div>
  );

  const renderMoods = () => (
    <div className="mb-12 border-t-4 border-brutal-black pt-8 animate-in slide-in-from-top-4 duration-500">
        <div className="mb-6 flex items-center gap-4">
            <div className="h-4 w-4 bg-brutal-red animate-pulse"></div>
            <h3 className="text-xl font-black uppercase tracking-widest">
                EMOTIONS // DATABASE
            </h3>
        </div>
        
        <div className="space-y-4">
            {Object.entries(MOOD_BRANCHES).map(([sector, moods]) => (
                <div key={sector} className="border-4 border-brutal-black bg-white transition-all duration-200 shadow-brutal">
                    <button 
                        onClick={() => toggleSector(sector)}
                        className={`
                            w-full flex justify-between items-center p-4 text-left 
                            font-black uppercase text-lg tracking-tight
                            hover:bg-brutal-black hover:text-white transition-colors
                            ${expandedSector === sector ? 'bg-brutal-black text-white' : ''}
                        `}
                    >
                        <span>{sector}</span>
                        <span className="font-mono">{expandedSector === sector ? '[-]' : '[+]'}</span>
                    </button>
                    
                    {expandedSector === sector && (
                        <div className="p-6 bg-brutal-white border-t-4 border-brutal-black animate-in slide-in-from-top-2 duration-200">
                            <div className="flex flex-wrap gap-3">
                                {moods.map(mood => (
                                    <button 
                                        key={mood} 
                                        onClick={() => handleMoodSearch(mood)}
                                        className="
                                            border-2 border-brutal-black bg-white px-4 py-2 
                                            text-sm font-bold uppercase tracking-widest
                                            hover:bg-brutal-red hover:text-white hover:border-brutal-black 
                                            hover:shadow-brutal-hover hover:-translate-y-1
                                            active:translate-y-0 active:shadow-none transition-all duration-100
                                        "
                                    >
                                        {mood}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            ))}
        </div>
    </div>
  );

  const renderLoader = () => (
    <div className="fixed inset-0 bg-brutal-white/90 z-50 flex flex-col items-center justify-center">
        <div className="text-6xl font-black animate-pulse">PROCESSING</div>
        <div className="mt-4 text-xl font-mono border-t-4 border-brutal-black pt-2 w-64 text-center">
            PLEASE WAIT...
        </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-brutal-white text-brutal-black p-4 md:p-8 lg:p-12 font-mono selection:bg-brutal-red selection:text-white">
      {loading && renderLoader()}

      <div className="max-w-7xl mx-auto">
        {viewState !== ViewState.DETAIL && (
            <>
                {renderHeader()}
                {renderSearch()}
                {isHome && renderMoods()}
            </>
        )}

        {errorMsg && (
            <div className="mb-8 border-4 border-brutal-black bg-brutal-red p-4 text-white font-bold text-xl shadow-brutal uppercase">
                ERROR: {errorMsg}
            </div>
        )}

        {viewState === ViewState.DETAIL && selectedReview ? (
            <ReviewView 
                review={selectedReview} 
                onBack={() => setViewState(ViewState.HOME)}
                onSelectSimilar={handleSelectMovie}
            />
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {movies.map((movie, index) => (
                    <BrutalCard 
                        key={index} 
                        hoverEffect={true} 
                        onClick={() => handleSelectMovie(movie.title)}
                        className="flex flex-col min-h-[300px]"
                    >
                        <div className="flex-grow">
                            <div className="flex justify-between items-start mb-4">
                                <h2 className="text-3xl font-black uppercase leading-8 tracking-tight break-words hyphens-auto">
                                    {movie.title}
                                </h2>
                            </div>
                            <div className="mb-4 space-y-2">
                                <BrutalTag text={movie.year} invert />
                                <BrutalTag text={movie.director} />
                            </div>
                            <p className="text-lg font-bold leading-snug border-t-4 border-brutal-black pt-4">
                                {movie.short_synopsis}
                            </p>
                        </div>
                        <div className="mt-6 flex justify-end">
                            <span className="text-sm font-bold uppercase border-b-2 border-brutal-black">
                                Read Review &rarr;
                            </span>
                        </div>
                    </BrutalCard>
                ))}
            </div>
        )}
      </div>
      
      <footer className="mt-24 border-t-4 border-brutal-black pt-8 text-center font-bold uppercase text-sm">
        <p>Generated by Gemini 2.5 Flash // No Rights Reserved</p>
      </footer>
    </div>
  );
};

export default App;
