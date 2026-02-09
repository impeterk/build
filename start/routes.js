import { ImageResponse } from '@vercel/og';
import env from '#start/env';
import router from '@adonisjs/core/services/router';
const ccHeader = env.get('NODE_ENV') === 'production' ? `public, max-age=${60 * 60 * 24}` : 'public, max-age=0';
router.on('/').render('pages/home').as('home');
router.get('/icon.png', async ({ response }) => {
    const imageResponse = new ImageResponse({
        type: 'div',
        key: 'div',
        props: {
            children: '🍪',
            style: {
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 24,
            },
        },
    }, {
        width: 32,
        height: 32,
    });
    const buffer = Buffer.from(await imageResponse.arrayBuffer());
    response
        .header('Content-Type', 'image/png')
        .header('Cache-Control', ccHeader)
        .send(buffer);
});
router
    .get('/:id', ({ params, view }) => {
    return view.render('pages/id', { id: params.id });
})
    .as('id');
//# sourceMappingURL=routes.js.map