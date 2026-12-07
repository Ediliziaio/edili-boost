/** Same selector for rendered HTML and client navigation. */
export function selectRelatedPosts(posts, current, limit = 3) {
  const tags = new Set((current.tags || []).map(tag => tag.toLocaleLowerCase('it')));
  const candidates = posts.filter(post => post.slug !== current.slug);
  const seed = [...current.slug].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const ranked = candidates
    .map((post, index) => ({
      post,
      score: (post.tags || []).filter(tag => tags.has(tag.toLocaleLowerCase('it'))).length * 2 + Number(post.category === current.category),
      order: (index + seed) % Math.max(candidates.length, 1),
    }))
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .map(item => item.post);

  // Il solo punteggio sceglie sempre gli stessi articoli: dieci guide non
  // comparivano mai tra le correlate e avevano come unico link interno
  // l'indice del blog. L'ultimo posto va quindi all'articolo che segue nella
  // lista (a giro): così ogni articolo è correlato di almeno un altro.
  const position = posts.findIndex(post => post.slug === current.slug);
  const next = position >= 0 && posts.length > 1 ? posts[(position + 1) % posts.length] : null;
  if (!next || limit < 2) return ranked.slice(0, limit);
  const picked = ranked.filter(post => post.slug !== next.slug).slice(0, limit - 1);
  return [...picked, next];
}
