import MovieCard from "../components/MovieCard";
import { useState } from "react";

function Home() {
	const [searchQuery, setSearchQuery] = useState("");

	const movies = [
		{ id: 1, title: "John Wick", release_date: "1991" },
		{ id: 2, title: "Fran Wick", release_date: "2001" },
		{ id: 3, title: "Gonzo Wick", release_date: "2026" },
		{ id: 4, title: "Gal FFFFF", release_date: "2026" },
	];

	const handleSearch = (e) => {
    e.preventDefault();
    console.log(searchQuery);
    setSearchQuery();
    searchQuery("");
  };

	return (
		<div div className="home">
			<form onSubmit={handleSearch} className="search-form">
				<input
					type="text"
					name=""
					id=""
					placeholder="Search for movies..."
					className="search-form"
					value={searchQuery}
					onChange={(e) => setSearchQuery(e.target.value)}
				/>
				<button type="submit" className="search-button">
					Search
				</button>
			</form>

			<div className="movies-grid">
				{movies.map(
					(movie) =>
						movie.title.toLowerCase().startsWith(searchQuery) && (
							<MovieCard movie={movie} key={movie.id} />
						),
				)}
			</div>
		</div>
	);
}

export default Home;
