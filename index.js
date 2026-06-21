async function getFloor(slug) {
  const url = `https://api.opensea.io/api/v2/collections/${slug}/stats`;
  const res = await fetch(url);
  const data = await res.json();
  const floor = data?.total?.floor_price;
  console.log(floor ? `🖼️ ${slug} floor: ${floor} ETH` : "Not found / rate limited");
}
const slug = process.argv[2];
if (!slug) { console.error("Usage: node index.js collection-slug"); process.exit(1); }
getFloor(slug).catch((e) => console.error(e.message));
