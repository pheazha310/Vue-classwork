# Vue Router Notes

1. `useRoute()` gives you the current route object so you can read `params`, `query`, and other route data.
2. `useRouter()` gives you the router instance so you can navigate with `push()`, `replace()`, or `back()`.
3. `<router-link>` updates the URL through Vue Router, so the app changes views without a full page reload.
4. A plain `<a>` tag asks the browser to do a normal navigation, which reloads the page.
5. A `beforeEach` guard runs before every navigation.
6. Returning nothing or `true` allows the navigation.
7. Returning a route location redirects.
8. Returning `false` cancels the navigation.
9. The catch-all route should go last in the routes array so it does not swallow more specific routes before they match.
