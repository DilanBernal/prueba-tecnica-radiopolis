import { processPdfAsync } from '@firecrawl/pdf-inspector'
import { Buffer } from 'node:buffer'
import { extractOpData } from '@/lib/op-extraction'

const MAX_FILE_SIZE = 10 * 1024 * 1024

function errorResponse(code: string, message: string, status: number) {
  return Response.json({ error: { code, message } }, { status })
}

export async function POST(request: Request) {
  let formData: FormData

  try {
    formData = await request.formData()
  } catch {
    return errorResponse('INVALID_FORM', 'No se pudo leer el archivo enviado.', 400)
  }

  const file = formData.get('file')

  if (!(file instanceof File)) {
    return errorResponse('FILE_REQUIRED', 'Selecciona un archivo PDF para continuar.', 400)
  }

  if (file.size === 0) {
    return errorResponse('EMPTY_FILE', 'El archivo está vacío.', 400)
  }

  if (file.size > MAX_FILE_SIZE) {
    return errorResponse('FILE_TOO_LARGE', 'El PDF no puede superar los 10 MB.', 413)
  }

  const buffer = Buffer.from(await file.arrayBuffer())

  if (buffer.subarray(0, 5).toString('ascii') !== '%PDF-') {
    return errorResponse('INVALID_PDF', 'El archivo seleccionado no es un PDF válido.', 415)
  }

  let result: Awaited<ReturnType<typeof processPdfAsync>>

  try {
    result = await processPdfAsync(buffer)
  } catch (error) {
    console.error('No se pudo procesar el PDF de la OP.', error)
    return errorResponse('PDF_PROCESSING_FAILED', 'No se pudo leer el PDF. Verifica que el archivo no esté dañado.', 422)
  }

  if (result.pdfType !== 'TextBased' || result.pagesNeedingOcr.length > 0) {
    return errorResponse(
      'SCANNED_PDF',
      'Este PDF parece escaneado o contiene páginas sin texto seleccionable. Sube una copia digital con texto para continuar.',
      422,
    )
  }

  if (!result.markdown?.trim()) {
    return errorResponse('NO_TEXT_FOUND', 'No se encontró texto para extraer en el PDF.', 422)
  }

  try {
    return Response.json(extractOpData(result.markdown))
  } catch (error) {
    console.error('No se pudieron validar los datos extraídos de la OP.', error)
    return errorResponse('EXTRACTION_FAILED', 'No se pudieron preparar los datos de esta OP. Prueba con otro PDF.', 422)
  }
}
