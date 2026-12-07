import { describe, expect, it } from 'vitest'
import { contentDisposition } from './content-disposition.js'

describe('contentDisposition', () => {
  it('strips control characters and quotes from file names', () => {
    const header = contentDisposition('attachment', 'bad"\r\nname.txt')
    expect(header).toContain('attachment;')
    expect(header).not.toMatch(/[\r\n]/)
    expect(header).toContain('filename="badname.txt"')
  })

  it('provides an RFC 5987 encoded name for non-ASCII characters', () => {
    const header = contentDisposition('inline', 'résumé.pdf')
    expect(header).toContain("filename*=UTF-8''r%C3%A9sum%C3%A9.pdf")
    expect(header).toContain('filename="r_sum_.pdf"')
  })
})
