export const shapes = {
  crystal: 'M7 0h2v2h2v2h2v2h1v4h-2v2h-2v2H9v2H7v-2H6v-2H4v-2H2V6h1V4h2V2h2ZM7 4H6v2H5v3h1v2h1Z',
  dice: 'M2 1h12v1h1v12h-1v1H2v-1H1V2h1ZM3 3v3h3V3Zm7 0v3h3V3ZM7 7v2h2V7Zm-4 3v3h3v-3Zm7 0v3h3v-3Z',
  copy: 'M1 1h10v3H9V3H3v6h1v2H1ZM5 5h10v10H5Zm2 2v6h6V7Z',
  replay:
    'M5 1h6v1h2v2h1v2h1v5h-1v2h-2v1h-2v1H5v-1H3v-2H2v-2h3v2h6v-1h1V5h-2V4H6v1h1v1h1v1H1V1h1v1h1v1h1V2h1Z',
  play: 'M3 1h2v1h2v1h2v2h2v1h2v1h2v2h-2v1h-2v1H9v2H7v1H5v1H3Z',
  book: 'M0 3h1V2h5v1h1v1h2V3h1V2h5v1h1v10h-5v1H9v1H7v-1H5v-1H0Zm2 1v7h4v1h1V5H6V4Zm12 0h-4v1H9v7h1v-1h4Z',
  sound:
    'M0 6h3V5h1V4h1V3h1V2h2v12H6v-1H5v-1H4v-1H3v-1H0ZM9 5h2v1h1v4h-1v1H9V9h1V7H9Zm3-3h2v1h1v2h1v6h-1v2h-1v1h-2v-2h1v-2h1V6h-1V4h-1Z',
  silent:
    'M0 6h3V5h1V4h1V3h1V2h2v12H6v-1H5v-1H4v-1H3v-1H0Zm10-1h2v1h2V5h2v2h-1v2h1v2h-2v-1h-2v1h-2V9h1V7h-1Z',
  expand: 'M1 1h6v2H3v4H1ZM9 1h6v6h-2V3H9Zm4 8h2v6H9v-2h4ZM1 9h2v4h4v2H1Z',
  shrink: 'M7 7H1V5h4V1h2Zm2 0V1h2v4h4v2Zm0 2h6v2h-4v4H9Zm-2 0v6H5v-4H1V9Z',
  menu: 'M1 2h14v2H1Zm0 5h14v2H1Zm0 5h14v2H1Z',
  close:
    'M2 2h2v1h1v1h1v1h1v1h2V5h1V4h1V3h1V2h2v2h-1v1h-1v1h-1v1h-1v2h1v1h1v1h1v1h1v2h-2v-1h-1v-1h-1v-1H9v-1H7v1H6v1H5v1H4v1H2v-2h1v-1h1v-1h1V9h1V7H5V6H4V5H3V4H2Z',
  heart:
    'M1 4h1V3h1V2h3v1h1v1h2V3h1V2h3v1h1v1h1v5h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H7v-1H6v-1H5v-1H4v-1H3v-1H2V9H1Z',
  monster:
    'M4 1h8v1h2v2h1v7h-1v1h-2v3h-2v-2H9v2H7v-2H6v2H4v-3H2v-1H1V4h1V2h2ZM3 6v3h1v1h3V7H6V6Zm10 0h-3v1H9v3h3V9h1Z',
  weapon:
    'M12 1h3v3h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H8v1h1v1h1v2H8v-1H7v-1H6v-1H5v1H4v1H3v2H1v-2h1v-1h1v-1h1v-1H3V9H2V8H1V6h2v1h1v1h1V7h1V6h1V5h1V4h1V3h1V2h2Z',
  potion:
    'M5 1h6v2h-1v3h1v1h2v2h1v4h-1v1h-1v1H4v-1H3v-1H2V9h1V7h2V6h1V3H5ZM7 4v3H6v1H5v1h6V8h-1V7H9V4Z',
  exit: 'M1 1h9v4H8V3H3v10h5v-2h2v4H1Zm10 3h1v1h1v1h1v1h2v2h-2v1h-1v1h-1v1h-1V9H5V7h6Z',
  crown: 'M1 4h2v2h2v1h1V5h1V3h2v2h1v2h1V6h2V4h2v4h-1v3H2V8H1Zm1 8h12v2H2Z',
};
export function icon(name) {
  let extra = '';
  if (name === 'heart')
    extra =
      '<path d="M1 7h1v2h2v2h2v1h4v-1h1v-1h2V8h1V5h1v4h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H7v-1H6v-1H5v-1H4v-1H3v-1H2V9H1Z" fill="#ad1733"/><path d="M3 4h3v1H4v2H3Z" fill="#ffdcaa"/>';
  return (
    '<svg aria-hidden="true" class="icon ' +
    name +
    '" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill-rule="evenodd" fill="currentColor" d="' +
    shapes[name] +
    '"/>' +
    extra +
    '</svg>'
  );
}
