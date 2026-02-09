function isSameOrigin(url) {
    return url.origin === window.location.origin;
}
document.addEventListener('click', async (event) => {
    const link = event.target.closest('a');
    if (!link)
        return;
    if (link.target === '_blank')
        return;
    const url = new URL(link.href);
    if (!isSameOrigin(url))
        return;
    event.preventDefault();
    if (!document.startViewTransition) {
        window.location.href = url.href;
        return;
    }
    const response = await fetch(url.href, {
        headers: { 'X-View-Transition': 'true' },
    });
    const html = await response.text();
    const doc = new DOMParser().parseFromString(html, 'text/html');
    document.startViewTransition(() => {
        document.title = doc.title;
        document.body.replaceWith(doc.body);
        history.pushState(null, '', url.href);
    });
});
window.addEventListener('popstate', () => {
    window.location.reload();
});
export {};
//# sourceMappingURL=view-transition.js.map