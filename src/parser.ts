import Papa from 'papaparse'

export async function parseCsvToArray(file: File): Promise<string[][]> {
  const buffer = await file.arrayBuffer()
  let text: string

  try {
    text = new TextDecoder('utf-8', { fatal: true }).decode(buffer)
  } catch {
    text = new TextDecoder('windows-1252').decode(buffer)
  }

  const results = Papa.parse<string[]>(text, { header: false })
  console.log('Parsed: ', results.data)
  return results.data
}
