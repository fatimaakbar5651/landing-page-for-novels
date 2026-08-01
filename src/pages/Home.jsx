
<section className="featured" id="novels"></section>

import NovelCard from "../components/NovelCard";
import novels from "../data";

function Home() {
  return (
    <section className="featured">
      <h1 className="section-title">Featured Novels</h1>

      <div className="cards">
        {novels.map((novel) => (
          <NovelCard
            key={novel.id}
            image={novel.image}
            title={novel.title}
            author={novel.author}
            price={novel.price}
          />
        ))}
      </div>
    </section>
  );
}

export default Home;