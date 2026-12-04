import assert from 'node:assert/strict'
import { test } from 'node:test'
import { extractOpData } from './op-extraction'

const firstExample = `
## ORDEN No. OP90001

|CIUDAD|BOGOTA|||FECHA|||2027-03-10|||ORDEN CLIENTE No.|||55001-1||
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|AGENCIA|AGENCIA EJEMPLO DE MEDIOS SAS||||TIPO PROPUESTA||NORMAL|||NIT.|||900000000||
|ANUNCIANTE|BEBIDAS FICTICIAS DEL VALLE SAS||||PERIODO DESDE||2027-03-01|||MES FACTURADO|||Marzo||
|PRODUCTO|FESTIVAL GASTRONÓMICO DE EJEMPLO||||PERIODO HASTA||2027-03-14|||ELABORADO POR|||Analista de Pauta||
|EMISORA / PRODUCTO|PROGRAMA / SECCIÓN|FORMATO|DUR.||CANT.|TARIFA||VALOR TOTAL||DCTO %|VALOR BRUTO||VOL AGEN|VALOR NETO|
|EMISORA A FM|MUSICAL|PROMO|-||60|$ 400.000||$ 24.000.000||90.00%|$ 2.400.000||10%|$ 2.160.000|
|EMISORA A FM|PROGRAMA DE LA MAÑANA|MENCION|20||20|$ 900.000||$ 18.000.000||88.00%|$ 2.160.000||10%|$ 1.944.000|
|MARCA DIGITAL|REDES SOCIALES|REEL|-||2|$ 3.000.000||$ 6.000.000||40.00%|$ 3.600.000||15%|$ 3.060.000|
|MARCA DIGITAL|BTL|EVENTO BTL|-||1||$ 30.000.000|$ 30.000.000||0.00%|$ 30.000.000||10%|$ 27.000.000|

**SUB-TOTAL $ 47.240.000 $ 42.126.000**

**IMPUESTOS $ 8.975.600**

**TOTAL $ 56.215.600**

**OBSERVACIONES:** Evento: Festival Gastronómico de Ejemplo, 12 al 14 de marzo de 2027, Parque Central de Ejemplo.

**APROBACIONES:** DIRECTOR MEDIOS-GERENTE COMERCIAL-DIRECTORA COMERCIAL
`

test('extracts general fields from the first OP format', () => {
  const result = extractOpData(firstExample)

  assert.deepEqual(result.data, {
    number: 'OP90001',
    client: 'BEBIDAS FICTICIAS DEL VALLE SAS',
    event: 'FESTIVAL GASTRONÓMICO DE EJEMPLO',
    issueDate: '2027-03-10',
    total: '56.215.600',
    discount: '90.00%, 88.00%, 40.00%, 0.00%',
    observations: 'Evento: Festival Gastronómico de Ejemplo, 12 al 14 de marzo de 2027, Parque Central de Ejemplo.',
  })
  assert.deepEqual(result.missingFields, [])
})

test('extracts the second OP and does not mistake the subtotal for the total', () => {
  const markdown = `
ORDEN No. OP90002
|FECHA|||2027-03-11|
|ANUNCIANTE|ELECTRODOMÉSTICOS IMAGINARIOS SAS|
|PRODUCTO|FESTIVAL GASTRONÓMICO DE EJEMPLO|
|EMISORA / PRODUCTO|DCTO %|
|MARCA DIGITAL|40.00%|
**SUB-TOTAL $ 24.180.000 $ 21.589.500**
**IMPUESTOS $ 4.594.200**
**TOTAL $ 28.774.200**
**OBSERVACIONES:** Segundo patrocinador del evento.
**APROBACIONES:** Dirección comercial.
`

  const result = extractOpData(markdown)

  assert.equal(result.data.number, 'OP90002')
  assert.equal(result.data.client, 'ELECTRODOMÉSTICOS IMAGINARIOS SAS')
  assert.equal(result.data.issueDate, '2027-03-11')
  assert.equal(result.data.total, '28.774.200')
  assert.equal(result.data.observations, 'Segundo patrocinador del evento.')
  assert.deepEqual(result.missingFields, [])
})

test('reports required fields that need manual review', () => {
  const result = extractOpData('Texto que no tiene los datos de una orden.')

  assert.deepEqual(result.missingFields, ['number', 'client', 'event', 'issueDate', 'total'])
})

test('extracts fields when PDF Inspector returns the table as one flattened paragraph', () => {
  const result = extractOpData(
    'ORDEN No. OP90001 |FECHA|||2027-03-10| |ANUNCIANTE|BEBIDAS FICTICIAS SAS| |PRODUCTO|FESTIVAL DE EJEMPLO| |EMISORA / PRODUCTO|PROGRAMA|DCTO %| |RADIO|MUSICAL|90.00%| |DIGITAL|REEL|40.00%| SUB-TOTAL $ 47.240.000 TOTAL $ 56.215.600 OBSERVACIONES: Evento de prueba. APROBACIONES: Dirección.',
  )

  assert.equal(result.data.issueDate, '2027-03-10')
  assert.equal(result.data.client, 'BEBIDAS FICTICIAS SAS')
  assert.equal(result.data.event, 'FESTIVAL DE EJEMPLO')
  assert.equal(result.data.total, '56.215.600')
  assert.equal(result.data.discount, '90.00%, 40.00%')
  assert.deepEqual(result.missingFields, [])
})
