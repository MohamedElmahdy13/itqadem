import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'products/:id', // Specify the dynamic route
    renderMode: RenderMode.Prerender, // Set the render mode to Prerender
    getPrerenderParams: async () => {
      // Return hardcoded parameters for now to test
      return [
        { id: 'test' }, // Replace '123' with your desired test ID
      ];
    },
  },
  {
    path: '**', // Catch-all fallback route
    renderMode: RenderMode.Prerender,
  },
];
