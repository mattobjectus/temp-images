import { useQuery } from "@tanstack/react-query";
import { useGlobalContext } from "./context";
import axios from "axios";

const Gallery = () => {
  const { searchTerm } = useGlobalContext();
  const clientKey = import.meta.env.VITE_UNSPLASH_API_KEY;
  console.log("API KEY: " + clientKey);
  const url = `https://api.unsplash.com/search/photos?client_id=${clientKey}`;
  const imageResponse = useQuery({
    queryKey: ["images", searchTerm],
    queryFn: async () => {
      const result = await axios.get(`${url}&query=${searchTerm}`);
      return result.data;
    },
  });
  if (imageResponse.isLoading) {
    return (
      <section className="image-container">
        <h4>Loading...</h4>
      </section>
    );
  }
  if (imageResponse.isError) {
    return (
      <section className="image-container">
        <h4>There was an error...</h4>
      </section>
    );
  }

  const results = imageResponse?.data?.results || [];
  if (results.length < 1) {
    return (
      <section className="image-container">
        <h4>No Results</h4>
      </section>
    );
  }
  return (
    <section className="image-container">
      {results.map((item) => {
        const url = item?.urls?.regular;
        return (
          <img
            src={url}
            key={item.id}
            alt={item.alt_description}
            className="img"
          ></img>
        );
      })}
    </section>
  );
};
export default Gallery;
