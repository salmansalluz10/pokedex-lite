# Pokedex Lite 

A simple, responsive Pokedex web application created using reactjs used to find details about different pokemon built with React.

## Features
- **Browse Pokémon**: Fetches data directly from PokeAPI.
- **Search**: Real-time filtering by name.
- **Type Filter**: Filter Pokémon by their types(Fire, Water, etc.).
- **Favorites**: Mark your favorite Pokémon and they stay saved even if you refresh(stored inside    localstorage)!
- **Modal View**: Click a card to see detailed stats like HP,attack ect.
- **Pagination**: Easy navigation each page 20 pokemons.

## Tech Stack
- **React.js(vite)**: Frontend framework.
- **React Router**: For page navigation.
- **Bootstrap5**: For responsive styling and the modals.
- **PokeAPI**: Source of all Pokémon data.
- **FontAwesome** : For Generating icons

## How to run
1. Open your terminal in the project folder.
2. Run `npm install` to install dependencies.
3. Run `npm run dev` to start the development server.
4. Open `http://localhost:5173` in your browser.


## Challenges Faced

### 1. Synchronizing Bootstrap with React
**Challenge**: One of the biggest hurdles was making the Bootstrap Modal play nice with React's state.Because Bootstrap uses its own JavaScript to hide/show elements, clicking the "Close" button would hide the modal visually, but React still thought a Pokémon was selected. This meant I couldn't open the same Pokémon card twice in a row.

**Solution**: I used the 'useRef' hook to link the modal HTML to React, and added an event listener for 'hidden.bs.modal'. Now, when the modal finishes closing, it triggers a function that resets the React state to 'null'. This keeps the UI and the data perfectly synced.

### 2. Optimizing Data Fetching
**Challenge**: Loading detailed stats and images for 20 Pokémon at once created a delay if fetched one by one.

**Solution**: I implemented 'Promise.all()' to fetch all Pokémon details in parallel. This significantly improved the "snappiness" of the app by making multiple API requests at the same time rather than waiting for each one to finish sequentially.