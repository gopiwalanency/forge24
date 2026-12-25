import Button from '../components/Button.jsx';

export default function NotFound() {
  return (
    <section className="sv-hero bg-ink text-center" aria-labelledby="missing-title">
      <div className="shell">
        <h1 id="missing-title" className="display sv-title mt-10 text-white">
          Page not <span className="accent">found.</span>
        </h1>
        <div className="mt-8">
          <Button href="/" arrow>
            Back to home
          </Button>
        </div>
      </div>
    </section>
  );
}
