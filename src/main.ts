/** Entry point: start the game and surface any start-up failure to the player instead of a blank page. */
import { Game } from './core/Game';

const game = new Game();
if (new URLSearchParams(location.search).has('debug')) (window as any).__game = game;
game.boot().catch((e) => {
  console.error(e);
  const f = document.getElementById('fatal')!;
  if (f.classList.contains('hidden')) {
    document.getElementById('fatalText')!.textContent = 'Something went wrong while starting the game. Please reload the page.';
    f.classList.remove('hidden');
    document.getElementById('loading')!.classList.add('hidden');
  }
});
