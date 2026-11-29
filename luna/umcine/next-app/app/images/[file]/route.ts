import { publicAsset } from '../../_layout/public-asset'

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  return publicAsset('images', file)
}
