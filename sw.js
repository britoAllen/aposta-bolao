self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);
    if (event.request.method === 'POST' && url.searchParams.get('share-target') === '1') {
        event.respondWith((async () => {
            const formData = await event.request.formData();
            const file = formData.get('comprovante_file');
            const cache = await caches.open('shared-receipt-cache');
            if (file) {
                await cache.put('/shared-file', new Response(file, {
                    headers: {
                        'Content-Type': file.type,
                        'X-File-Name': encodeURIComponent(file.name)
                    }
                }));
            }
            return Response.redirect('./index.html?received=1#secao-comprovante', 303);
        })());
    }
});