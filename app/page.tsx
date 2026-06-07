export default function Home() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>Storefront</h1>
      <p>Click below to purchase the item.</p>
      <form action="/api/nijipe/create-invoice" method="POST">
        <button type="submit">Buy for $15</button>
      </form>
    </main>
  );
}
