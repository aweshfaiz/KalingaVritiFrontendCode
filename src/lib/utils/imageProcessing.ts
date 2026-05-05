export type OutputImageType = 'image/jpeg' | 'image/webp'

export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const

export const createImage = (url: string): Promise<HTMLImageElement> =>
    new Promise((resolve, reject) => {
        const image = new Image()
        image.addEventListener('load', () => resolve(image))
        image.addEventListener('error', (error) => reject(error))
        image.setAttribute('crossOrigin', 'anonymous')
        image.src = url
    })

const canvasToBlob = (canvas: HTMLCanvasElement, type: OutputImageType, quality: number) =>
    new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality))

export const getOutputExtension = (type: OutputImageType) => (type === 'image/webp' ? 'webp' : 'jpg')

export async function getCroppedImageBlob(params: {
    imageSrc: string
    pixelCrop: { x: number; y: number; width: number; height: number }
    targetWidth: number
    targetHeight: number
    outputType?: OutputImageType
    quality?: number
}): Promise<Blob> {
    const { imageSrc, pixelCrop, targetWidth, targetHeight, outputType = 'image/webp', quality = 0.9 } = params
    const image = await createImage(imageSrc)
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')

    if (!ctx) {
        throw new Error('Unable to create canvas context')
    }

    canvas.width = targetWidth
    canvas.height = targetHeight

    ctx.drawImage(
        image,
        pixelCrop.x,
        pixelCrop.y,
        pixelCrop.width,
        pixelCrop.height,
        0,
        0,
        targetWidth,
        targetHeight
    )

    const blob = await canvasToBlob(canvas, outputType, quality)
    if (blob) return blob

    const fallbackBlob = await canvasToBlob(canvas, 'image/jpeg', 0.9)
    if (!fallbackBlob) {
        throw new Error('Unable to export cropped image')
    }

    return fallbackBlob
}
