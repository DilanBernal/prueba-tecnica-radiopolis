import { z } from 'zod'

export const opFieldNames = [
  'number',
  'client',
  'event',
  'issueDate',
  'total',
  'discount',
  'observations',
] as const

export const opFields: Record<(typeof opFieldNames)[number], string> = {
  number: 'Número de OP',
  client: 'Cliente / anunciante',
  event: 'Evento / producto',
  issueDate: 'Fecha de emisión',
  total: 'Monto total',
  discount: 'Descuento',
  observations: 'Observaciones',
}

export const opExtractionSchema = z.object({
  number: z.string(),
  client: z.string(),
  event: z.string(),
  issueDate: z.string().refine(
    (value) => value === '' || /^\d{4}-\d{2}-\d{2}$/.test(value),
    'La fecha debe tener el formato AAAA-MM-DD',
  ),
  total: z.string(),
  discount: z.string(),
  observations: z.string(),
}).strict()

export const opExtractionResponseSchema = z.object({
  data: opExtractionSchema,
  missingFields: z.array(z.enum(opFieldNames)),
}).strict()

export type OpExtractedData = z.infer<typeof opExtractionSchema>
export type OpFieldName = (typeof opFieldNames)[number]
export type OpExtractionResponse = z.infer<typeof opExtractionResponseSchema>

const requiredFields: OpFieldName[] = ['number', 'client', 'event', 'issueDate', 'total']

function stripMarkdown(value: string) {
  return value
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .replace(/<[^>]*>/g, '')
    .trim()
}

function normalizeLabel(value: string) {
  return stripMarkdown(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .replace(/[.:]/g, '')
}

function extractTableCell(markdown: string, label: string) {
  const expectedLabel = normalizeLabel(label)
  const cells = markdown.split('|').map(stripMarkdown)
  const labelIndex = cells.findIndex((cell) => normalizeLabel(cell) === expectedLabel)

  return labelIndex < 0
    ? ''
    : cells.slice(labelIndex + 1).find((cell) => cell.length > 0) ?? ''
}

function normalizeDate(value: string) {
  const cleaned = stripMarkdown(value)
  const isoDate = cleaned.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)

  if (isoDate) {
    return `${isoDate[1]}-${isoDate[2].padStart(2, '0')}-${isoDate[3].padStart(2, '0')}`
  }

  const localDate = cleaned.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/)

  if (localDate) {
    return `${localDate[3]}-${localDate[2].padStart(2, '0')}-${localDate[1].padStart(2, '0')}`
  }

  return ''
}

function extractTotal(markdown: string) {
  const plainText = stripMarkdown(markdown)
  const match = plainText.match(/(?:^|[\s|])TOTAL\b[\s:|]*\$?\s*([\d.,]+)/i)

  const digits = match?.[1].replace(/[^\d]/g, '')
  return digits?.replace(/\B(?=(\d{3})+(?!\d))/g, '.') ?? ''
}

function extractDiscount(markdown: string) {
  const discounts = new Set<string>()
  const lines = markdown.replace(/\|\s+\|/g, '|\n|').split(/\r?\n/)

  for (const line of lines) {
    if (!line.includes('|')) continue

    const cells = line.split('|').map(stripMarkdown)
    const columnIndex = cells.findIndex((cell) => normalizeLabel(cell) === 'dcto %')

    if (columnIndex < 0) continue

    for (const row of lines) {
      if (!row.includes('|')) continue

      const value = row.split('|').map(stripMarkdown)[columnIndex]
      if (value && /^\d+(?:[.,]\d+)?%$/.test(value)) discounts.add(value)
    }

    break
  }

  if (discounts.size === 0) return ''

  return [...discounts].join(', ')
}

function extractObservations(markdown: string) {
  const match = markdown.match(/\bOBSERVACIONES?\s*:?\s*([\s\S]*?)(?=\bAPROBACIONES?\b|$)/i)
  return match ? stripMarkdown(match[1]).replace(/\s+/g, ' ').trim() : ''
}

export function extractOpData(markdown: string): OpExtractionResponse {
  const numberMatch = stripMarkdown(markdown).match(
    /\bORDEN\s*(?:No\.?|N[º°]\.?|NRO\.?)?\s*:?\s*(OP[\s-]*\d+)\b/i,
  )
  const rawData = opExtractionSchema.parse({
    number: numberMatch?.[1].replace(/[\s-]/g, '').toUpperCase() ?? '',
    client: extractTableCell(markdown, 'ANUNCIANTE'),
    event: extractTableCell(markdown, 'PRODUCTO'),
    issueDate: normalizeDate(extractTableCell(markdown, 'FECHA')),
    total: extractTotal(markdown),
    discount: extractDiscount(markdown),
    observations: extractObservations(markdown),
  })

  return opExtractionResponseSchema.parse({
    data: rawData,
    missingFields: requiredFields.filter((field) => !rawData[field].trim()),
  })
}
