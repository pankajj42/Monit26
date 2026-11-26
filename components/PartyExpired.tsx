import Decor from "./Decor";
export default function PartyExpired() {
  return (
    <main className="sec expired"><Decor />
      <h1 className="big">OH NO! YOU&apos;RE LATE!</h1>
      <p><b>Monit&apos;s birthday party is over!</b></p>
      <p>We had a beautiful celebration filled with games, laughter, cake and unforgettable memories.</p>
      <p>Thanks for being part of Monit&apos;s special day, even if you couldn&apos;t make it!</p>
      <small>The invitation has expired.</small>
    </main>
  );
}
