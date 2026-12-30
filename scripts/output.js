// Previews with Adventure build outside dist/, so they are never deployed or packaged.
export const output = process.env.ADVENTURE === 'on' ? 'node_modules/.cache/adventure' : 'dist';
