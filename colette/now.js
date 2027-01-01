// The only file to touch for news. Nothing else on the site changes by hand.
// bar: the strip at the top of every page. The first line whose dates fit today shows. It takes itself down after "to".
// events: drop in the poster made for Instagram, with dates. It shows on the home page until "to", then it is gone.
// closed: dates nobody can pick in the booking, like '2027-07-04'.
const NOW = {
  bar: [
    { text: '20% off gift cards of $100+, through dec 31', link: '#gifts', to: '2026-12-31' },
    { text: '10 or more? ask about our family style menu', link: '#parties' }
  ],
  events: [],
  closed: []
};
// What one event looks like. Colette's own post from March 2025, never shown on its own, only from the link in the concept note.
const SAMPLE = { poster: 'opening-day.webp', alt: 'Poster: celebrate opening day with Colette, 11am to 3pm, to-go food and drinks on the patio', title: 'opening day on the patio', text: 'food and drinks to go, before and during the parade. 11 am to 3 pm.', link: '#visit', button: 'how to find us' };
