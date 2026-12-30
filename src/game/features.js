// Adventure is held back until the free game is established on Google Play.
// TASK-62 covers bringing it back: set this to true, then follow that task.
// Until then, ADVENTURE=on builds a private preview. See "Hidden Adventure mode" in README.md.
export const ADVENTURE = process.env.ADVENTURE === 'on';
