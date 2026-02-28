// SPA Hash Router

export class Router {
    constructor(routes) {
        this.routes = routes;
        this.currentRoute = null;
        window.addEventListener('hashchange', () => this.handleRoute());
    }

    handleRoute() {
        const hash = window.location.hash.slice(1) || '/';
        const parts = hash.split('/').filter(Boolean);

        let matched = null;
        let params = {};

        for (const route of this.routes) {
            const routeParts = route.path.split('/').filter(Boolean);

            if (routeParts.length !== parts.length) continue;

            let isMatch = true;
            const tempParams = {};

            for (let i = 0; i < routeParts.length; i++) {
                if (routeParts[i].startsWith(':')) {
                    tempParams[routeParts[i].slice(1)] = decodeURIComponent(parts[i]);
                } else if (routeParts[i] !== parts[i]) {
                    isMatch = false;
                    break;
                }
            }

            if (isMatch) {
                matched = route;
                params = tempParams;
                break;
            }
        }

        if (!matched) {
            // fallback to home
            matched = this.routes.find(r => r.path === '/') || this.routes[0];
        }

        this.currentRoute = matched;
        this.render(matched, params);
        this.updateNavLinks(hash);
    }

    render(route, params) {
        const app = document.getElementById('app');
        app.innerHTML = '';
        const content = route.render(params);
        if (typeof content === 'string') {
            app.innerHTML = content;
        } else if (content instanceof HTMLElement) {
            app.appendChild(content);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    updateNavLinks(hash) {
        document.querySelectorAll('.nav-link').forEach(link => {
            const route = link.getAttribute('data-route');
            if (route === hash || (route === '/' && (hash === '' || hash === '/'))) {
                link.classList.add('active');
            } else if (hash.startsWith(route) && route !== '/') {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    start() {
        this.handleRoute();
    }

    navigate(path) {
        window.location.hash = path;
    }
}
