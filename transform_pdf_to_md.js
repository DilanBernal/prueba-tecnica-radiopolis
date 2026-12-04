import { readFileSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import { processPdfWithOcr, processPdf, } from '@firecrawl/pdf-inspector';
import { parse } from 'node:path';

const pdf_route = process.argv[2];

if (!pdf_route) {
  console.error('Indica la ruta del PDF. Ejemplo: node transform_pdf_to_md.js archivo.pdf');
  process.exit(1);
}

const nombreSinExt = parse(pdf_route).name;
const archivoSalida = `${nombreSinExt}.md`;
const pdf = readFileSync(pdf_route);
const result = processPdf(pdf);
const ocr = await processPdfWithOcr(pdf);

console.log('Tipo de PDF:', ocr.pdfType);
console.log('Nombre de PDF:', archivoSalida);
console.log('Páginas enviadas a OCR:', ocr.pagesRoutedToOcr);

await writeFile(`.vscode/docs/${archivoSalida}`, ocr.markdown || 'No se pudo extraer texto.', 'utf-8');
console.log('Archivo resultado.md guardado con éxito.');
