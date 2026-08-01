function NovelCard({ image, title, author, price }) {
  return (
    <div className="novel-card">
      <img src={image} alt={title} />

      <h2>{title}</h2>

      <p><strong>Author:</strong> {author}</p>

      <h3>{price}</h3>

      <button>Read More</button>
    </div>
  );
}

export default NovelCard;