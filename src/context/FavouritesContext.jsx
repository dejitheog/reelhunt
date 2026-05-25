import { createContext, useContext, useReducer, useEffect } from 'react';

const FavouritesContext = createContext(null);

const initialState = {
  favourites: JSON.parse(localStorage.getItem('reelhunt-favourites') || '[]'),
};

function favouritesReducer(state, action) {
  switch (action.type) {
    case 'ADD_FAVOURITE': {
      const exists = state.favourites.find(
        (f) => f.id === action.payload.id && f.media_type === action.payload.media_type
      );
      if (exists) return state;
      return { ...state, favourites: [...state.favourites, action.payload] };
    }
    case 'REMOVE_FAVOURITE': {
      return {
        ...state,
        favourites: state.favourites.filter(
          (f) => !(f.id === action.payload.id && f.media_type === action.payload.media_type)
        ),
      };
    }
    case 'TOGGLE_FAVOURITE': {
      const exists = state.favourites.find(
        (f) => f.id === action.payload.id && f.media_type === action.payload.media_type
      );
      if (exists) {
        return {
          ...state,
          favourites: state.favourites.filter(
            (f) => !(f.id === action.payload.id && f.media_type === action.payload.media_type)
          ),
        };
      }
      return { ...state, favourites: [...state.favourites, action.payload] };
    }
    default:
      return state;
  }
}

export function FavouritesProvider({ children }) {
  const [state, dispatch] = useReducer(favouritesReducer, initialState);

  useEffect(() => {
    localStorage.setItem('reelhunt-favourites', JSON.stringify(state.favourites));
  }, [state.favourites]);

  const isFavourite = (id, media_type) =>
    state.favourites.some((f) => f.id === id && f.media_type === media_type);

  const toggleFavourite = (item) => dispatch({ type: 'TOGGLE_FAVOURITE', payload: item });

  return (
    <FavouritesContext.Provider
      value={{ favourites: state.favourites, isFavourite, toggleFavourite, dispatch }}
    >
      {children}
    </FavouritesContext.Provider>
  );
}

export const useFavourites = () => {
  const ctx = useContext(FavouritesContext);
  if (!ctx) throw new Error('useFavourites must be used within FavouritesProvider');
  return ctx;
};
