// Docs page - shows the guides in ../guides/<id>.<lang>.md, picked by the URL hash
const DOCS = [
    {
        id: 'fchparser',
        title: { en: 'FchParser', zh: 'FchParser' },
        summary: { en: 'Index the Freecash chain into Elasticsearch', zh: '把 Freecash 链数据索引进 Elasticsearch' }
    },
    {
        id: 'feipparser',
        title: { en: 'FeipParser', zh: 'FeipParser' },
        summary: { en: 'Parse FEIP operations from OP_RETURN', zh: '从 OP_RETURN 解析 FEIP 操作' }
    },
    {
        id: 'fapiserver',
        title: { en: 'FapiServer', zh: 'FapiServer' },
        summary: { en: 'Run a full or light FAPI service', zh: '运行完整或轻量 FAPI 服务' }
    },
    {
        id: 'apipserver',
        title: { en: 'ApipServer & ApipManager', zh: 'ApipServer 与 ApipManager' },
        summary: { en: 'Serve chain data over HTTP(S)', zh: '通过 HTTP(S) 提供链上数据' }
    },
    {
        id: 'apip-api',
        group: 'reference',
        title: { en: 'APIP APIs', zh: 'APIP API' },
        summary: { en: 'Every HTTP API of ApipServer', zh: 'ApipServer 的全部 HTTP API' }
    },
    {
        id: 'fapi-api',
        group: 'reference',
        title: { en: 'FAPI APIs', zh: 'FAPI API' },
        summary: { en: 'Every API of FapiServer, by component', zh: 'FapiServer 的全部 API，按组件' }
    },
    {
        id: 'requests',
        group: 'reference',
        title: { en: 'Encrypted requests and payment', zh: '加密请求与付费' },
        summary: { en: 'How clients prove who they are, encrypt and pay', zh: '客户端如何证明身份、加密和付费' }
    }
];

const TEXT = {
    description: { en: 'Install and run Freeverse servers', zh: '安装与运行 Freeverse 服务器' },
    servers: { en: 'Servers', zh: '服务器' },
    reference: { en: 'Reference', zh: '参考' },
    loading: { en: 'Loading...', zh: '加载中...' },
    failed: { en: 'Failed to load this document.', zh: '文档加载失败。' }
};

const DOC_VERSION = '20261216i';
const cache = new Map();
let renderSeq = 0;

document.addEventListener('DOMContentLoaded', () => {
    render();
    window.addEventListener('languageChanged', render);
    window.addEventListener('hashchange', () => {
        render();
        window.scrollTo(0, 0);
    });
});

function lang() {
    return window.currentLanguage === 'zh' ? 'zh' : 'en';
}

function t(value) {
    return value[lang()] ?? value.en;
}

function currentDoc() {
    const id = decodeURIComponent(location.hash.slice(1));
    return DOCS.find(d => d.id === id) || DOCS[0];
}

async function render() {
    const doc = currentDoc();
    document.getElementById('page-description').textContent = t(TEXT.description);
    renderNav(doc);

    const body = document.getElementById('dc-body');
    const seq = ++renderSeq;
    const key = `${doc.id}.${lang()}`;
    if (!cache.has(key)) body.innerHTML = `<p class="dc-status">${t(TEXT.loading)}</p>`;
    try {
        const md = await load(key);
        if (seq !== renderSeq) return;
        body.innerHTML = markdownToHtml(md);
        const h1 = body.querySelector('h1');
        document.title = `${h1 ? h1.textContent : doc.title.en} - Freeverse`;
    } catch (e) {
        if (seq !== renderSeq) return;
        console.error('Docs: failed to load', key, e);
        body.innerHTML = `<p class="dc-status">${t(TEXT.failed)}</p>`;
    }
}

function renderNav(doc) {
    const item = d => `
        <a class="dc-item${d === doc ? ' current' : ''}" href="#${d.id}">
            <span class="dc-item-title">${escapeHtml(t(d.title))}</span>
            <span class="dc-item-summary">${escapeHtml(t(d.summary))}</span>
        </a>`;
    document.getElementById('dc-nav').innerHTML = ['servers', 'reference'].map(g => {
        const docs = DOCS.filter(d => (d.group || 'servers') === g);
        return docs.length ? `<div class="dc-group">${escapeHtml(t(TEXT[g]))}</div>${docs.map(item).join('')}` : '';
    }).join('');
}

async function load(key) {
    if (cache.has(key)) return cache.get(key);
    const res = await fetch(`../guides/${key}.md?v=${DOC_VERSION}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    cache.set(key, text);
    return text;
}

// ---------- A small Markdown renderer: headings, paragraphs, fenced code, tables, lists, quotes ----------

function escapeHtml(s) {
    return String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function safeHref(url) {
    return /^(https?:|#|\.\.?\/|\/)/i.test(url) ? url : '#';
}

function inline(text) {
    const codes = [];
    let s = text.replace(/`([^`]+)`/g, (_, c) => {
        codes.push(`<code>${escapeHtml(c)}</code>`);
        return `\u0000${codes.length - 1}\u0000`;
    });
    s = escapeHtml(s);
    s = s.replace(/&lt;(https?:\/\/[^\s&]+)&gt;/g, (_, u) =>
        `<a href="${u}" target="_blank" rel="noopener">${u}</a>`);
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
        const href = safeHref(url.replace(/&amp;/g, '&'));
        const external = /^https?:/i.test(href);
        return `<a href="${escapeHtml(href)}"${external ? ' target="_blank" rel="noopener"' : ''}>${label}</a>`;
    });
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*\w])\*([^*\s][^*]*)\*(?!\w)/g, '$1<em>$2</em>');
    return s.replace(/\u0000(\d+)\u0000/g, (_, i) => codes[Number(i)]);
}

function splitRow(line) {
    let row = line.trim();
    if (row.startsWith('|')) row = row.slice(1);
    if (row.endsWith('|')) row = row.slice(0, -1);
    return row.split('|').map(c => c.trim());
}

const LIST_ITEM = /^(\s*)([-*]|\d+\.)\s+(.*)$/;

function markdownToHtml(md) {
    return renderBlocks(md.replace(/\r\n?/g, '\n').split('\n'));
}

function renderBlocks(lines) {
    const out = [];
    let i = 0;
    while (i < lines.length) {
        const line = lines[i];

        if (!line.trim()) { i++; continue; }

        // fenced code
        if (/^\s*```/.test(line)) {
            const fence = line.match(/^\s*/)[0].length;
            const body = [];
            i++;
            while (i < lines.length && !/^\s*```/.test(lines[i])) {
                const lead = lines[i].match(/^\s*/)[0].length;
                body.push(lines[i++].slice(Math.min(lead, fence)));
            }
            i++;
            out.push(`<pre><code>${escapeHtml(body.join('\n'))}</code></pre>`);
            continue;
        }

        // heading
        const h = /^(#{1,4})\s+(.*)$/.exec(line);
        if (h) {
            const level = h[1].length;
            out.push(`<h${level}>${inline(h[2])}</h${level}>`);
            i++;
            continue;
        }

        // table
        if (line.trim().startsWith('|') && i + 1 < lines.length && /^\s*\|?\s*:?-{3,}/.test(lines[i + 1])) {
            const head = splitRow(line);
            i += 2;
            const rows = [];
            while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(splitRow(lines[i++]));
            // columns whose cells are all short stay narrow, leaving the room to the long ones
            const narrow = head.map((_, c) => rows.length > 0 && rows.every(r => (r[c] || '').length <= 12));
            const cls = c => narrow[c] ? ' class="dc-narrow"' : '';
            out.push('<div class="dc-table"><table><thead><tr>' +
                head.map((c, k) => `<th${cls(k)}>${inline(c)}</th>`).join('') + '</tr></thead><tbody>' +
                rows.map(r => '<tr>' + r.map((c, k) => `<td${cls(k)}>${inline(c)}</td>`).join('') + '</tr>').join('') +
                '</tbody></table></div>');
            continue;
        }

        // block quote
        if (/^\s*>/.test(line)) {
            const body = [];
            while (i < lines.length && /^\s*>/.test(lines[i])) body.push(lines[i++].replace(/^\s*>\s?/, ''));
            out.push(`<blockquote>${renderBlocks(body)}</blockquote>`);
            continue;
        }

        // list: items at this indent; deeper-indented lines belong to the item above
        const li = LIST_ITEM.exec(line);
        if (li) {
            const indent = li[1].length;
            const ordered = /\d/.test(li[2]);
            const items = [];
            while (i < lines.length) {
                const m = LIST_ITEM.exec(lines[i]);
                if (m && m[1].length === indent && /\d/.test(m[2]) === ordered) {
                    items.push([m[3]]);
                    i++;
                } else if (lines[i].trim() && /^\s+/.test(lines[i]) &&
                           lines[i].match(/^\s*/)[0].length > indent) {
                    items[items.length - 1].push(lines[i].slice(indent + 2));
                    i++;
                } else if (!lines[i].trim() && i + 1 < lines.length &&
                           (LIST_ITEM.exec(lines[i + 1])?.[1].length === indent ||
                            lines[i + 1].match(/^\s*/)[0].length > indent)) {
                    i++;
                } else break;
            }
            const tag = ordered ? 'ol' : 'ul';
            out.push(`<${tag}>` + items.map(body => {
                const [first, ...rest] = body;
                return `<li>${inline(first)}${rest.length ? renderBlocks(rest) : ''}</li>`;
            }).join('') + `</${tag}>`);
            continue;
        }

        // paragraph
        const para = [lines[i++].trim()];
        while (i < lines.length && lines[i].trim() && !/^\s*(```|#{1,4}\s|\||>)/.test(lines[i]) &&
               !LIST_ITEM.test(lines[i])) {
            para.push(lines[i++].trim());
        }
        out.push(`<p>${inline(para.join(' '))}</p>`);
    }
    return out.join('\n');
}
