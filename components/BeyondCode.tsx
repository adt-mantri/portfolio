type Book = {
  title: string;
  author: string;
  progress: number;
  coverClass: string;
};

type IconName = "book" | "yoga" | "sketch";

function InterestIcon({ name }: { name: IconName }) {
  if (name === "book") {
    return <svg className="card-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" /><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" /></svg>;
  }

  if (name === "yoga") {
    return <svg className="card-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="2.25" /><path d="M8 20c1.1-3.1 2.5-4.65 4-4.65S14.9 16.9 16 20M5 13.5c2.2 0 4.1-.9 5.35-2.65l1.3-1.85 1.3 1.85A6.55 6.55 0 0 0 19 13.5M7.5 20h9" /></svg>;
  }

  return <svg className="card-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m4 20 4.25-1.1L19 8.15a2.15 2.15 0 0 0-3.05-3.05L5.1 15.75 4 20Z" /><path d="m13.8 7.25 3 3M4.5 20.5h15" /></svg>;
}

const books: Book[] = [
  { title: "1984", author: "George Orwell", progress: 62, coverClass: "cover-1984" },
  {
    title: "Tuesdays with Morrie",
    author: "Mitch Albom",
    progress: 38,
    coverClass: "cover-morrie",
  },
];

const currentFocus = [
  "Building full-stack AI applications",
  "Reading 1984",
  "Exploring cybersecurity and AI",
  "Practicing yoga",
  "Learning something new every day",
];

function BookCard({ book }: { book: Book }) {
  return (
    <article className="book-card">
      <div className={`book-cover ${book.coverClass}`} role="img" aria-label={`${book.title} book cover placeholder`}>
        <span className="book-cover-type">Currently reading</span>
        <strong>{book.title}</strong>
        <span>{book.author}</span>
      </div>
      <div className="book-meta">
        <div>
          <h4>{book.title}</h4>
          <p>{book.author}</p>
        </div>
        <span className="progress-badge">{book.progress}%</span>
      </div>
      <progress value={book.progress} max="100" aria-label={`${book.title} reading progress`}>
        {book.progress}%
      </progress>
    </article>
  );
}

export default function BeyondCode() {
  return (
    <section id="beyond" className="beyond reveal" aria-labelledby="beyond-heading">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="beyond-heading">Beyond code</h2>
          <span className="idx">FIG. C</span>
        </div>
        <p className="beyond-intro">
          The quiet habits that keep my creative and analytical sides in conversation.
        </p>

        <div className="beyond-layout">
          <div className="interest-grid">
            <article className="interest-card reading-card">
              <div className="card-label"><InterestIcon name="book" /> Reading</div>
              <h3>Currently reading</h3>
              <div className="book-grid">
                {books.map((book) => <BookCard key={book.title} book={book} />)}
              </div>
              <div className="author-note">
                <span>Favorite author</span>
                <strong>Agatha Christie</strong>
                <p>
                  I&apos;ve loved Agatha Christie&apos;s mysteries since childhood. I enjoy books that
                  explore human nature, critical thinking, and different perspectives.
                </p>
              </div>
            </article>

            <article className="interest-card mini-card">
              <div className="card-label"><InterestIcon name="yoga" /> Yoga</div>
              <p>Yoga helps me recharge, improve focus, and maintain balance after long coding sessions.</p>
            </article>

            <article className="interest-card mini-card sketch-card">
              <div className="card-label"><InterestIcon name="sketch" /> Sketching</div>
              <p>
                I enjoy sketching as a creative outlet whenever inspiration strikes. It complements
                the analytical side of software engineering.
              </p>
            </article>
          </div>

          <aside className="current-card" aria-labelledby="current-heading">
            <div className="current-header">
              <div>
                <span className="status-dot" aria-hidden="true" />
                <span className="eyebrow">Live snapshot</span>
              </div>
              <span className="current-id">AM / NOW</span>
            </div>
            <h3 id="current-heading">Currently</h3>
            <ol className="current-list">
              {currentFocus.map((item, index) => (
                <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>
              ))}
            </ol>
            <p className="current-foot">Last refreshed: always in progress.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
