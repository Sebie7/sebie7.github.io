import { visit } from 'unist-util-visit';

// Turns Obsidian's ![[picture.png]] into a normal image, so notes can be pasted as they are.
export default function obsidianImages() {
  return (tree) => {
    visit(tree, 'text', (node, index, parent) => {
      if (!node.value.includes('![[')) return;
      const out = [];
      let last = 0;
      for (const m of node.value.matchAll(/!\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g)) {
        if (m.index > last) out.push({ type: 'text', value: node.value.slice(last, m.index) });
        const file = m[1].trim().split('/').pop();
        out.push({ type: 'image', url: './' + encodeURI(file), alt: file.replace(/\.\w+$/, '') });
        last = m.index + m[0].length;
      }
      if (!out.length) return;
      if (last < node.value.length) out.push({ type: 'text', value: node.value.slice(last) });
      parent.children.splice(index, 1, ...out);
      return index + out.length;
    });
  };
}
